"use client";

import type { FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function ContactForm({
  email,
  text,
}: {
  email: string;
  text: Dictionary["contactForm"];
}) {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const signature = [value("firstName"), value("lastName")]
      .filter(Boolean)
      .join(" ");
    const body = [value("message"), "", signature, value("email")].join("\r\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(text.subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className="contact-form"
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      onSubmit={openDraft}
    >
      <div className="contact-names">
        <label>
          {text.firstName}
          <input name="firstName" autoComplete="given-name" maxLength={80} />
        </label>
        <label>
          {text.lastName}
          <input name="lastName" autoComplete="family-name" maxLength={80} />
        </label>
      </div>
      <label>
        {text.email} *
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        {text.message} *
        <textarea name="message" rows={4} required maxLength={2000} />
      </label>
      <div className="contact-submit">
        <small>{text.note}</small>
        <button className="button primary" type="submit">
          {text.submit}
        </button>
      </div>
    </form>
  );
}
