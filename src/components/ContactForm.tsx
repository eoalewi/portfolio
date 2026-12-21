import { useState, type FormEvent } from "react";
import { contactFormKey, profile } from "../content";

type Status = "idle" | "sending" | "sent" | "failed";

// With a Web3Forms key the message is sent straight to the inbox.
// Without one, the form opens the visitor's email app instead.
function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    if (!contactFormKey) {
      const subject = encodeURIComponent(String(fields.subject));
      const body = encodeURIComponent(`${fields.message}\n\n${fields.name} (${fields.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, access_key: contactFormKey }),
      });
      const result: { success?: boolean } = await response.json();
      if (!result.success) throw new Error("Message was not accepted");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      {/* Hidden trap for spam bots; people never see or tick it. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden />
      <button className="pill solid" type="submit" disabled={status === "sending"}>
        {!contactFormKey ? "Compose email →" : status === "sending" ? "Sending…" : "Send message →"}
      </button>
      <p role="status" className="muted">
        {status === "sent" && "Thanks, your message has been sent."}
        {status === "failed" && `Sorry, that didn't send. Please email ${profile.email} instead.`}
      </p>
    </form>
  );
}

export default ContactForm;
