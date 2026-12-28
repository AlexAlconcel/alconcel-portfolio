"use client";
import { useState } from "react";
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export default function Contact() {
  const [status, setStatus] = useState("");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!endpoint) return setStatus("Not sent. The form isn’t connected to an email service yet.");
    setStatus("Sending…");
    try {
      const r = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset(); setStatus("Message sent.");
    } catch { setStatus("Not sent. Please try again or email me directly."); }
  }
  return (
    <form onSubmit={send} className="space-y-5">
      {["name","email","subject"].map(f => <label key={f} className="block text-sm capitalize text-muted">{f}<input className="field text-ink" name={f} type={f === "email" ? "email" : "text"} required /></label>)}
      <label className="block text-sm text-muted">Message<textarea className="field text-ink" name="message" rows={4} required /></label>
      <button className="btn solid" disabled={status === "Sending…"}>Send message</button>
      <p role="status" className="text-sm">{status}</p>
    </form>
  );
}
