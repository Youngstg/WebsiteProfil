"use client";

import { useState, type FormEvent } from "react";
import { PixelIcon } from "@/components/ui/PixelIcon";

type Status = "idle" | "sending" | "success" | "error";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({
  compact = false,
  idPrefix = "contact",
}: {
  compact?: boolean;
  idPrefix?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const ids = {
    name: `${idPrefix}-name`,
    email: `${idPrefix}-email`,
    message: `${idPrefix}-message`,
    hint: `${idPrefix}-message-hint`,
    nameError: `${idPrefix}-name-error`,
    emailError: `${idPrefix}-email-error`,
    messageError: `${idPrefix}-message-error`,
    company: `${idPrefix}-company`,
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const company = String(data.get("company") ?? "");

    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "Please enter at least 2 characters.";
    if (!emailPattern.test(email))
      nextErrors.email = "Please enter a valid email address.";
    if (message.length < 10)
      nextErrors.message = "Please write at least 10 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      setFeedback("Please fix the highlighted fields.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
      };

      if (!response.ok) {
        throw new Error(
          payload.message ??
            "The transmission could not be sent. Please email me directly.",
        );
      }

      setStatus("success");
      setFeedback(
        payload.message ?? "Message received. I usually reply within 1–2 days.",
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
    <form
      className={`contact-form ${compact ? "contact-form--compact" : ""}`}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="field">
        <label htmlFor={ids.name}>Your name</label>
        <input
          id={ids.name}
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          aria-describedby={errors.name ? ids.nameError : undefined}
          aria-invalid={errors.name ? true : undefined}
          placeholder="Player name"
        />
        {errors.name ? (
          <p id={ids.nameError} className="mt-1 text-[10px] font-bold text-magenta">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={ids.email}>Email</label>
        <input
          id={ids.email}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby={errors.email ? ids.emailError : undefined}
          aria-invalid={errors.email ? true : undefined}
          placeholder="you@example.com"
        />
        {errors.email ? (
          <p id={ids.emailError} className="mt-1 text-[10px] font-bold text-magenta">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor={ids.message}>Message</label>
        <textarea
          id={ids.message}
          name="message"
          required
          minLength={10}
          aria-describedby={errors.message ? ids.messageError : ids.hint}
          aria-invalid={errors.message ? true : undefined}
          placeholder="Tell me about the role, product, or collaboration…"
        />
        <p id={ids.hint} className="mt-1 text-[10px] opacity-70">
          At least 10 characters. No spam, ever.
        </p>
        {errors.message ? (
          <p
            id={ids.messageError}
            className="mt-1 text-[10px] font-bold text-magenta"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={ids.company}>Company</label>
        <input
          id={ids.company}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="pixel-btn pixel-btn--small"
          disabled={status === "sending"}
        >
          <PixelIcon name="mail" className="h-3.5 w-3.5" />
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <a className="pixel-link text-[11px]" href="mailto:immanuelsgt@gmail.com">
          or email directly
        </a>
      </div>

      <p
        className={`contact-form__status ${
          status === "error"
            ? "text-magenta"
            : status === "success"
              ? "text-grass"
              : ""
        }`}
        role="status"
        aria-live="polite"
      >
        {feedback}
      </p>
    </form>
  );
}
