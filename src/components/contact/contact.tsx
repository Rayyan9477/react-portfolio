import { type ChangeEvent, type FormEvent, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "../../data/profile";

// Keep the encoded URI short for mail handlers with tighter length limits.
const maxDraftUrlLength = 1800;
const submissionTimeoutMs = 15_000;
const emailApp = `mailto:${profile.email}?subject=Portfolio%20inquiry`;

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
  const draftText = `Name: ${fields.fullName.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`;
  const encodedBody = new URLSearchParams({
    body: draftText.replaceAll("\n", "\r\n"),
  })
    .toString()
    .replaceAll("+", "%20");
  const draft = `${emailApp}&${encodedBody}`;
  const draftFits = draft.length <= maxDraftUrlLength;
  const deliveryIssue = state === "error" || state === "unconfirmed";
  const showDraft = state === "draft" || deliveryIssue;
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
      setState("idle");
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
            {profile.email} <FiArrowUpRight aria-hidden="true" />
          </a>
          <button
            className="button small"
            type="button"
            onClick={() => copyText(profile.email)}
          >
            {copyLabel(profile.email, "Copy email")}
          </button>
        </div>
        <a
          className="text-link"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          Connect on LinkedIn <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <form
        onSubmit={submit}
        aria-label="Contact Rayyan"
        aria-describedby="contact-note"
      >
        <div>
          <label htmlFor="full-name">Full name</label>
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
          <label htmlFor="email">Email address</label>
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
              setState("idle");
            }}
            readOnly={state === "sending"}
          />
        </div>
        <div>
          <label htmlFor="message">Message</label>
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
            ? "Your message is submitted through Formspree. Please avoid sharing sensitive information."
            : "Prepare a draft to copy or open in your email app. Your message stays here until you leave this page."}
        </p>
        <button
          className="button primary"
          type="submit"
          aria-disabled={state === "sending" || undefined}
        >
          {state === "sending"
            ? "Sending…"
            : configured
              ? "Send message"
              : "Prepare email draft"}
          <FiArrowUpRight aria-hidden="true" />
        </button>
        <p
          role="status"
          aria-atomic="true"
          className={deliveryIssue ? "sr-only" : "form-feedback"}
        >
          {state === "success"
            ? "Message sent. Thank you for reaching out."
            : state === "draft"
              ? draftFits
                ? "Your message is ready to copy or open in your email app."
                : "Your message is ready. Copy the full draft below, then open your email app."
              : state === "sending"
                ? "Sending your message…"
                : ""}
          {announceCopy && (
            <span className="sr-only">
              {copied.ok
                ? `${copiedAddress ? "Email address" : "Email draft"} copied.`
                : `Could not copy the ${clipboardTarget}.`}
            </span>
          )}
        </p>
        {deliveryIssue && (
          <p role="alert" className="form-feedback error">
            {state === "unconfirmed"
              ? "We couldn’t confirm delivery."
              : "Your message could not be sent."}{" "}
            Your text has been kept.{" "}
            {draftFits
              ? "You can use the email draft below."
              : "Copy the full draft below, then open your email app."}
          </p>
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
            <button
              className="button small"
              type="button"
              onClick={() => copyText(draftText)}
            >
              {copyLabel(draftText, "Copy draft")}
            </button>
            <a className="text-link" href={draftFits ? draft : emailApp}>
              {draftFits ? "Open email draft" : "Open email app"}
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        )}
      </form>
    </section>
  );
}
