import { site } from "@/content/site";

// AI search bots are named explicitly so it's clear we want to appear in AI answers.
const aiBots = [
  "OAI-SearchBot",    // ChatGPT search
  "ChatGPT-User",     // ChatGPT opening a page for a user
  "GPTBot",           // OpenAI training
  "Claude-SearchBot", // Claude search
  "Claude-User",      // Claude opening a page for a user
  "ClaudeBot",        // Anthropic training
  "PerplexityBot",    // Perplexity search
  "Perplexity-User",
  "Google-Extended",  // Gemini
  "Bingbot",
  "Googlebot",
];

export default function robots() {
  return {
    rules: [
      ...aiBots.map((bot) => ({ userAgent: bot, allow: "/" })),
      { userAgent: "*", allow: "/" }, // everyone else too
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}