"use client";

import { useId, useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";
type FieldErrors = { name?: string; email?: string; message?: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function EnvelopeArt({ status }: { status: Status }) {
  return (
    <svg
      viewBox="0 0 240 150"
      className="ij-mail-art"
      aria-hidden="true"
      data-state={status}
    >
      <circle cx="196" cy="34" r="19" fill="#FFD23F" opacity=".9" />
      <circle cx="196" cy="34" r="30" fill="#FFD23F" opacity=".16" />
      <path d="M16 122c38-20 76-14 108-4 30 9 60 6 100-10v42H16Z" fill="#6E8C5A" opacity=".35" />
      <g className="ij-mail-envelope">
        <rect x="62" y="52" width="116" height="70" rx="12" fill="#FFF9EE" stroke="#14122B" strokeWidth="4" />
        <path d="M62 62l58 42 58-42" fill="none" stroke="#14122B" strokeWidth="4" strokeLinejoin="round" />
        <rect x="88" y="34" width="64" height="26" rx="8" fill="#FFD23F" stroke="#14122B" strokeWidth="3" />
        <path d="M100 47h40" stroke="#14122B" strokeWidth="3" strokeLinecap="round" opacity=".5" />
      </g>
      <g className="ij-mail-spark" fill="#FFD23F">
        <circle cx="46" cy="52" r="4" />
        <circle cx="202" cy="82" r="3" />
        <path d="M196 112l6-12 6 12-12 4Z" opacity=".8" />
      </g>
      <g className="ij-mail-firework" fill="none" stroke="#E9836C" strokeWidth="3" strokeLinecap="round">
        <path d="M42 28v-14M42 28l10-10M42 28l-10-10M42 28h14M42 28H28" />
      </g>
    </svg>
  );
}

export function MailboxForm({ email }: { email: string }) {
  const uid = useId().replace(/:/g, "");
  const ids = {
    name: `ij-mail-name-${uid}`,
    email: `ij-mail-email-${uid}`,
    message: `ij-mail-message-${uid}`,
    company: `ij-mail-company-${uid}`,
    hint: `ij-mail-hint-${uid}`,
    nameError: `ij-mail-name-error-${uid}`,
    emailError: `ij-mail-email-error-${uid}`,
    messageError: `ij-mail-message-error-${uid}`,
  };
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const emailValue = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const company = String(data.get("company") ?? "");

    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "Please enter at least 2 characters.";
    if (!emailPattern.test(emailValue))
      nextErrors.email = "Please enter a valid email address.";
    if (message.length < 10)
      nextErrors.message = "Please write at least 10 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFeedback("Please fix the highlighted fields.");
      return;
    }

    setStatus("sending");
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: emailValue, message, company }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      if (!response.ok) {
        throw new Error(
          payload.message ??
            "The letter could not be sent. Please email me directly.",
        );
      }
      setStatus("success");
      setFeedback(
        payload.message ?? "Pesan terkirim. I usually reply within 1–2 days.",
      );
      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email me directly.",
      );
    }
  }

  return (
    <div className="ij-mailbox" data-state={status}>
      <div className="ij-mailbox__art">
        <EnvelopeArt status={status} />
        <p className="ij-mailbox__postmark" aria-hidden="true">
          Bukittinggi · 2026
        </p>
      </div>

      <form className="ij-mail" onSubmit={onSubmit} noValidate>
        <div className="ij-mail__row">
          <label className="ij-field" htmlFor={ids.name}>
            <span>Your name</span>
            <input
              id={ids.name}
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? ids.nameError : undefined}
              placeholder="Nama kamu"
            />
            {errors.name ? (
              <em id={ids.nameError} className="ij-field__error">
                {errors.name}
              </em>
            ) : null}
          </label>
          <label className="ij-field" htmlFor={ids.email}>
            <span>Email</span>
            <input
              id={ids.email}
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? ids.emailError : undefined}
              placeholder="kamu@email.com"
            />
            {errors.email ? (
              <em id={ids.emailError} className="ij-field__error">
                {errors.email}
              </em>
            ) : null}
          </label>
        </div>

        <label className="ij-field" htmlFor={ids.message}>
          <span>Message</span>
          <textarea
            id={ids.message}
            name="message"
            required
            minLength={10}
            rows={3}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? ids.messageError : ids.hint}
            placeholder="Ceritakan peran, produk, atau kolaborasi yang kamu pikirkan…"
          />
          <em id={ids.hint} className="ij-field__hint">
            At least 10 characters. No spam, ever.
          </em>
          {errors.message ? (
            <em id={ids.messageError} className="ij-field__error">
              {errors.message}
            </em>
          ) : null}
        </label>

        <div className="ij-mail__trap" aria-hidden="true">
          <label htmlFor={ids.company}>Company</label>
          <input
            id={ids.company}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="ij-mail__actions">
          <button
            type="submit"
            className="ij-button ij-button--ink"
            disabled={status === "sending"}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18v12H3zM3 7l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {status === "sending"
              ? "Sending…"
              : status === "success"
                ? "Send another"
                : "Send message"}
          </button>
          <a className="ij-inline-link" href={`mailto:${email}`}>
            or email directly
          </a>
        </div>

        <p className="ij-mail__status" role="status" aria-live="polite">
          {feedback}
        </p>
      </form>
    </div>
  );
}
