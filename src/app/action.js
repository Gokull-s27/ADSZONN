"use server";

export async function submitEnquiry(prevState, formData) {
  const enquiry = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    company: formData.get("company"),
    service: formData.get("service"),
    message: formData.get("message"),
  };

  // Runs on the server: this prints in the VS Code terminal, not in Chrome
  console.log("New enquiry:", enquiry);

  return { ok: true };
}