import { type ChangeEvent, type FormEvent, useRef, useState } from "react";
import {
  FiAlertCircle,
  FiAlertTriangle,
  FiCheckCircle,
  FiMail,
} from "react-icons/fi";
import { IconExternalArrow, IconInternalArrow } from "../chrome/Icons";
import { profile } from "../../data/profile";

// Keep the encoded URI short for mail handlers with tighter length limits.
const maxDraftUrlLength = 1800;
const submissionTimeoutMs = 15_000;

export function buildMailtoDraft(
  fields: { fullName: string; email: string; message: string },
  toEmail: string,
  maxLength = maxDraftUrlLength,
): { draftText: string; href: string; fits: boolean } {
  const draftText = `Name: ${fields.fullName.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`;
  const base = `mailto:${toEmail}?subject=Portfolio%20inquiry`;
  const encodedBody = new URLSearchParams({
    body: draftText.replace(/\r?\n/g, "\r\n"),
  })
    .toString()
    .replaceAll("+", "%20");
  const fullHref = `${base}&${encodedBody}`;
  const fits = fullHref.length <= maxLength;
  return { draftText, href: fits ? fullHref : base, fits };
}

export default function Contact() {
  const [fields, setFields] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [state, setState] = useState<
    "idle" | "sending" | "draft" | "success" | "error" | "unconfirmed"
  >("idle");
  const sending = useRef(false);
  const [copied, setCopied] = useState<{
    text: string;
    ok: boolean;
  } | null>(null);
  const formId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() ?? "";
  const configured = /^[a-z0-9]+$/i.test(formId);
  const {
    draftText,
    href: draftHref,
    fits: draftFits,
  } = buildMailtoDraft(fields, profile.email);
  const deliveryIssue = state === "error" || state === "unconfirmed";
  const showDraft = state === "draft" || deliveryIssue;
  const visibleStatus = state === "success" || state === "draft";
  const calloutVariant =
    state === "success"
      ? "success"
      : state === "draft"
        ? "draft"
        : state === "error"
          ? "error"
          : state === "unconfirmed"
            ? "warning"
            : null;
  const submitLabel =
    state === "sending"
      ? "Sending…"
      : deliveryIssue
        ? "Try again"
        : configured
          ? "Send message"
          : "Prepare email draft";
  const statusText =
    state === "success"
      ? "Message sent. Thank you for reaching out."
      : state === "draft"
        ? draftFits
          ? "Your message is ready to copy or open in your email app."
          : "Your message is ready. Copy the full draft below, then open your email app."
        : state === "sending"
          ? "Sending your message…"
          : "";
  const copiedAddress = copied?.text === profile.email;
  const clipboardTarget = copiedAddress ? "email address" : "email draft";
  const announceCopy =
    copied && (copiedAddress || (showDraft && copied.text === draftText));

  function copyLabel(text: string, idle: string) {
    if (copied?.text !== text) return idle;
    return copied.ok ? "Copied" : "Copy failed";
  }

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ text, ok: true });
    } catch {
      setCopied({ text, ok: false });
    }
  }

  function updateText(field: "fullName" | "message", label: string) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.currentTarget;
      event.currentTarget.setCustomValidity(
        value && !value.trim() ? `Enter ${label}.` : "",
      );
      setFields((previous) => ({ ...previous, [field]: value }));
      setState((current) =>
        current === "success" || current === "draft" ? "idle" : current,
      );
    };
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (sending.current) return;
    setCopied(null);
    if (!configured) {
      setState("draft");
      return;
    }
    sending.current = true;
    setState("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(
      () => controller.abort(),
      submissionTimeoutMs,
    );
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        credentials: "omit",
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fields.fullName.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
        }),
      });
      if (!response.ok) {
        setState("error");
        return;
      }
      form
        .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          "input, textarea",
        )
        .forEach((field) => field.setCustomValidity(""));
      setFields({ fullName: "", email: "", message: "" });
      setState("success");
    } catch {
      setState("unconfirmed");
    } finally {
      window.clearTimeout(timer);
      sending.current = false;
    }
  }
  return (
    <section
      id="contact"
      className="section shell contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-copy">
        <h2 id="contact-title">
          Have a problem
          <br />
          worth solving?
        </h2>
        <p>
          Let’s talk about an AI engineering role, a system you’re building, or
          a workflow that could work better.
        </p>
        <div className="contact-actions">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} <IconExternalArrow />
          </a>
          <button
            className="button small"
            type="button"
            onClick={() => copyText(profile.email)}
          >
            {copyLabel(profile.email, "Copy email")}
          </button>
        </div>
        <div className="contact-links">
          <a
            className="text-link"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn <IconExternalArrow />
          </a>
          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub <IconExternalArrow />
          </a>
        </div>
      </div>
      <form
        onSubmit={submit}
        aria-label="Contact Rayyan"
        aria-describedby="contact-note"
        aria-busy={state === "sending" || undefined}
      >
        <div>
          <div className="field-label">
            <label htmlFor="full-name">Full name</label>
            <span className="required-mark" aria-hidden="true">
              *
            </span>
          </div>
          <input
            id="full-name"
            name="fullName"
            autoComplete="name"
            required
            maxLength={120}
            value={fields.fullName}
            onChange={updateText("fullName", "your name")}
            readOnly={state === "sending"}
          />
        </div>
        <div>
          <div className="field-label">
            <label htmlFor="email">Email address</label>
            <span className="required-mark" aria-hidden="true">
              *
            </span>
          </div>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={fields.email}
            onChange={(event) => {
              const value = event.currentTarget.value.trim();
              event.currentTarget.setCustomValidity("");
              setFields((previous) => ({ ...previous, email: value }));
              setState((current) =>
                current === "success" || current === "draft" ? "idle" : current,
              );
            }}
            readOnly={state === "sending"}
          />
        </div>
        <div>
          <div className="field-label">
            <label htmlFor="message">Message</label>
            <span className="required-mark" aria-hidden="true">
              *
            </span>
          </div>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            maxLength={5000}
            value={fields.message}
            onChange={updateText("message", "a message")}
            readOnly={state === "sending"}
          />
        </div>
        <p id="contact-note" className="form-note">
          {configured
            ? "Messages are sent via Formspree. Please avoid sharing sensitive information."
            : "Prepare a draft to copy or open in your email app. Your message stays here until you leave this page."}
        </p>
        <button
          className={state === "unconfirmed" ? "button" : "button primary"}
          type="submit"
          aria-disabled={state === "sending" || undefined}
        >
          {submitLabel}
          {state !== "sending" && <IconInternalArrow />}
        </button>
        <div
          className={
            calloutVariant
              ? `form-callout form-callout-${calloutVariant}`
              : "sr-only"
          }
          data-status={calloutVariant ? state : undefined}
        >
          <div className={visibleStatus ? "form-callout-header" : "sr-only"}>
            {state === "success" && (
              <FiCheckCircle className="form-callout-icon" aria-hidden="true" />
            )}
            {state === "draft" && (
              <FiMail className="form-callout-icon" aria-hidden="true" />
            )}
            <p role="status" aria-atomic="true">
              {statusText}
              {announceCopy && (
                <span className="sr-only">
                  {statusText ? " " : ""}
                  {copied.ok
                    ? `${copiedAddress ? "Email address" : "Email draft"} copied.`
                    : `Could not copy the ${clipboardTarget}.`}
                </span>
              )}
            </p>
          </div>
          {deliveryIssue && (
            <div className="form-callout-header">
              {state === "unconfirmed" ? (
                <FiAlertTriangle
                  className="form-callout-icon"
                  aria-hidden="true"
                />
              ) : (
                <FiAlertCircle
                  className="form-callout-icon"
                  aria-hidden="true"
                />
              )}
              <p role="alert">
                {state === "unconfirmed"
                  ? "I couldn’t confirm delivery."
                  : "Your message could not be sent."}{" "}
                Your text has been kept.{" "}
                {draftFits
                  ? "You can use the email draft below."
                  : "Copy the full draft below, then open your email app."}
              </p>
            </div>
          )}
          {showDraft && (
            <div className="email-draft">
              {!draftFits && (
                <>
                  <label htmlFor="email-draft-text">Email draft text</label>
                  <p id="email-draft-note" className="form-note">
                    Copy the full draft below and paste it into your email app.
                  </p>
                  <textarea
                    id="email-draft-text"
                    rows={4}
                    readOnly
                    value={draftText}
                    aria-describedby="email-draft-note"
                  />
                </>
              )}
              <div className="email-draft-actions">
                <button
                  className={
                    state === "unconfirmed" && !draftFits
                      ? "button primary"
                      : "button small"
                  }
                  type="button"
                  onClick={() => copyText(draftText)}
                >
                  {copyLabel(draftText, "Copy draft")}
                </button>
                <a
                  className={
                    state === "unconfirmed"
                      ? draftFits
                        ? "button primary"
                        : "button"
                      : "text-link"
                  }
                  href={draftHref}
                >
                  {draftFits ? "Open email draft" : "Open email app"}
                  <IconExternalArrow />
                </a>
              </div>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
