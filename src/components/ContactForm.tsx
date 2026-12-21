import type { FormEvent } from "react";
import { profile } from "../content";

// There is no server, so the form opens the visitor's email app with the message filled in.
function ContactForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button className="pill solid" type="submit">Compose email →</button>
    </form>
  );
}

export default ContactForm;
