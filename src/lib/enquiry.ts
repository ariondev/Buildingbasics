// Sends a form to public/enquiry.php, which emails it to the business mailbox.
// Resolves true only when the server confirms the email was handed over for delivery.
export async function sendEnquiry(form: "callback" | "quote", data: FormData): Promise<boolean> {
  data.set("form", form);
  try {
    const response = await fetch("/enquiry.php", { method: "POST", body: data });
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return typeof result === "object" && result !== null && "ok" in result && result.ok === true;
  } catch {
    return false;
  }
}
