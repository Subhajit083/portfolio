"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import type { SocialLink } from "@/data/portfolio";

interface ContactSectionProps {
  email: string;
  location: string;
  socials: SocialLink[];
}

export function ContactSection({ email, location, socials }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        mode?: "delivered" | "client-relay";
        recipient?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(payload.error ?? "Unable to send your message right now.");
        return;
      }

      if (payload.mode === "client-relay") {
        const targetEmail = payload.recipient ?? email;
        const relayResponse = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: name.trim(),
              email: senderEmail.trim(),
              message: message.trim(),
              _subject: `Portfolio message from ${name.trim()}`,
              _replyto: senderEmail.trim(),
              _template: "table",
              _captcha: "false",
              _url: window.location.href,
            }),
          }
        );

        const relayPayload = (await relayResponse.json()) as {
          success?: boolean | string;
          message?: string;
        };
        const relayOk =
          relayPayload.success === true || relayPayload.success === "true";

        if (!relayResponse.ok || !relayOk) {
          setStatus("error");
          const detail = relayPayload.message ?? "";
          setFeedback(
            detail.toLowerCase().includes("activat")
              ? `One-time activation email sent to ${targetEmail}. Open it and click Activate Form, then submit again.`
              : detail || `Could not deliver automatically. Please email ${targetEmail} directly.`
          );
          return;
        }
      }

      setStatus("success");
      setFeedback(
        payload.mode === "delivered" && payload.message
          ? payload.message
          : `Thanks, ${name.trim()}. Your message has been sent to ${email}.`
      );
      setName("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please email directly.");
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent("Hello Subhajit")}`;

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
      {/* Direct Details & Socials */}
      <div className="space-y-8 md:col-span-5">
        <div>
          <p className="text-base leading-relaxed text-muted">
            Interested in collaborating on a project, discussing an internship
            or entry-level software role, or connecting on tech? Send a note or
            reach out directly.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-subtle">
            Direct Email
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCopyEmail}
              title="Open Gmail compose and copy email address"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-border underline-offset-4 hover:decoration-accent"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              {email}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-accent/50 hover:text-accent"
            >
              Open in Gmail
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-1 rounded border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-ink/30 hover:text-ink"
            >
              Mail App
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1 rounded border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-ink/30 hover:text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
          <p className="font-mono text-xs text-subtle">{location}</p>
        </div>

        <div className="space-y-3 border-t border-border pt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-subtle">
            Elsewhere
          </p>
          <ul className="divide-y divide-border border-y border-border">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-2.5 text-sm transition-colors hover:text-accent"
                >
                  <span className="font-medium text-ink group-hover:text-accent">
                    {social.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    {social.handle}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Contact Form */}
      <div className="md:col-span-7">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-lg border border-border bg-surface p-6 sm:p-8"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-xs uppercase tracking-wider text-muted"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Jane Doe"
              className="mt-2 w-full rounded border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs uppercase tracking-wider text-muted"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={senderEmail}
              onChange={(event) => setSenderEmail(event.target.value)}
              placeholder="jane@company.com"
              className="mt-2 w-full rounded border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-xs uppercase tracking-wider text-muted"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell me a little about the role, project, or timeline..."
              className="mt-2 w-full resize-y rounded border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Send
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              {status === "submitting" ? "Sending..." : "Send Message"}
            </button>

            {feedback ? (
              <p
                role="status"
                className={`text-xs font-medium ${
                  status === "error" ? "text-accent" : "text-ink"
                }`}
              >
                {feedback}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}