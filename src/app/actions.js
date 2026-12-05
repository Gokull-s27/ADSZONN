"use server";

import { headers } from "next/headers";
import { site, serviceTitles } from "@/content/site";

// ---------- 1. Cleaning ----------
// Removes invisible control characters. Newlines (\r\n) in a name or subject
// could let an attacker add extra email headers like "Bcc:" (header injection).
function clean(value, keepNewlines = false) {
  if (typeof value !== "string") return "";
  const bad = keepNewlines ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(bad, "").trim();
}

// ---------- 2. Validation ----------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s-]{7,20}$/;

function validate(data) {
  const errors = {};
  if (data.name.length < 2 || data.name.length > 80) errors.name = "Enter your name (2–80 characters).";
  if (!EMAIL_RE.test(data.email) || data.email.length > 254) errors.email = "Enter an email like name@company.com.";
  if (!PHONE_RE.test(data.phone)) errors.phone = "Enter a phone number with at least 7 digits.";
  if (data.company.length > 100) errors.company = "Keep this under 100 characters.";
  // Allow-list: only accept services we actually offer
  if (data.service !== "" && !serviceTitles.includes(data.service)) errors.service = "Choose a service from the list.";
  if (data.message.length > 2000) errors.message = "Keep this under 2000 characters.";
  return errors;
}

// ---------- 3. Simple rate limit ----------
// Max 5 enquiries per IP address every 10 minutes. Stored in memory, so it resets
// when the server restarts — good enough to stop casual spam.
const hits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 5;
}

// ---------- 4. Sending the email ----------
async function sendEmail(data) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL;

  // No key set yet: while developing, just print it so you can keep testing.
  if (!apiKey || !from || !to) {
    if (process.env.NODE_ENV === "development") {
      console.log("📩 (dev, no email configured) New enquiry:", data);
      return;
    }
    throw new Error("Email is not configured");
  }

  // Plain text only: visitor input is never treated as HTML.
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Company: ${data.company || "-"}`,
    `Service: ${data.service || "Not sure yet"}`,
    "",
    "Message:",
    data.message || "-",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email, // so you can just click Reply in your inbox
      subject: `Website enquiry from ${data.name}`,
      text,
    }),
  });

  if (!res.ok) {
    // Log only the status. Never log the API key.
    console.error("Resend failed with status", res.status);
    throw new Error("Email failed");
  }
}

// ---------- 5. The action the form calls ----------
export async function submitEnquiry(prevState, formData) {
  // Honeypot: a hidden field real people never see. Bots fill everything in.
  if (formData.get("hp_extra")) {
    return { ok: true }; // pretend it worked so the bot doesn't learn
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return { ok: false, message: `Too many attempts. Please wait a few minutes, or call ${site.phone}.`, values: {} };
  }

  const data = {
    name: clean(formData.get("name")),
    email: clean(formData.get("email")).toLowerCase(),
    phone: clean(formData.get("phone")),
    company: clean(formData.get("company")),
    service: clean(formData.get("service")),
    message: clean(formData.get("message"), true),
  };

  const errors = validate(data);
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, values: data };
  }

  try {
    await sendEmail(data);
    return { ok: true };
  } catch {
    return {
      ok: false,
      message: `Sorry, your enquiry couldn't be sent. Please call ${site.phone} or email ${site.email}.`,
      values: data,
    };
  }
}