 "use client";
import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending"); setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your enquiry. Please try again.");
      setState("success"); setMessage("Thank you — your enquiry has been sent. A confirmation email is on its way.");
      form.reset();
    } catch (error) {
      setState("error"); setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }
  return <form className="modern-contact-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Full name<input required minLength={2} maxLength={100} name="name" placeholder="Your name" autoComplete="name" /></label>
      <label>Email address<input required type="email" maxLength={254} name="email" placeholder="you@example.com" autoComplete="email" /></label>
      <label className="full-field">Subject<input required minLength={3} maxLength={150} name="subject" placeholder="How can we help?" /></label>
      <label className="full-field">Your message<textarea required minLength={10} maxLength={5000} name="message" rows={5} placeholder="Tell us a little about your requirements..." /></label>
    </div>
    <div className="form-actions"><button type="submit" disabled={state==="sending"}>{state==="sending" ? "Sending your enquiry…" : "Send enquiry"} <span aria-hidden="true">→</span></button><span className="form-assurance">Typically replies within 1–2 business days</span></div>
    {message && <div className={`form-feedback ${state}`} role="status" aria-live="polite">{message}</div>}
  </form>;
}
