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
    const body = [value("message"), "", value("fullName"), value("email")].join(
      "\r\n",
    );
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
      <label>
        {text.fullName} *
        <input
          placeholder={text.nameHint}
          name="fullName"
          autoComplete="name"
          required
          maxLength={160}
        />
      </label>
      <label>
        {text.email} *
        <input
          placeholder={text.emailHint}
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        {text.message} *
        <textarea
          placeholder={text.messageHint}
          name="message"
          rows={4}
          required
          maxLength={2000}
        />
      </label>
      <button className="button primary contact-submit" type="submit">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        >
          <path d="m21 3-7 18-4-7-7-4 18-7ZM21 3 10 14" />
        </svg>
        {text.submit}
      </button>
    </form>
  );
}
