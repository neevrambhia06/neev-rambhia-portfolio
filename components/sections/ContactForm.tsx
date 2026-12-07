"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { profile } from "@/content/profile";
import { scrollToElement } from "@/components/providers/SmoothScrollProvider";
import { Button } from "@/components/ui/Button";
import { PlainLink } from "@/components/ui/PlainLink";
import { cn, isPlainClick } from "@/lib/utils";

/** The form's heading: "Send a message" scrolls here and focuses it. */
const FORM_HEADING_ID = "contact-form";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
// Public by design (Web3Forms' docs): it is in the page either way.
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

/**
 * "Send a message" in the contact panel: a link to the form, which a plain
 * click turns into a Lenis scroll. Focus moves to the form's heading, not a
 * field (on phones that would open the keyboard mid-scroll); Tab then lands
 * on Name.
 */
export function SendMessageLink({ children }: { children: React.ReactNode }) {
  return (
    <Button
      href={`#${FORM_HEADING_ID}`}
      variant="ghost"
      onClick={(event) => {
        const heading = document.getElementById(FORM_HEADING_ID);
        if (!heading || !isPlainClick(event)) return;
        event.preventDefault();
        scrollToElement(heading);
      }}
    >
      {children}
    </Button>
  );
}

type Status = "idle" | "submitting" | "success" | "error";

// The 2px focus edge is the border plus a 1px ring. 1rem text keeps iOS
// from zooming in on focus.
const field =
  "bg-bg border-hairline text-text text-body w-full rounded-xl border px-4 py-3 transition-[border-color,box-shadow] duration-200 ease-expo focus:border-accent focus:ring-1 focus:ring-accent focus:shadow-[0_0_24px_-4px_var(--accent)] focus-visible:outline-none user-invalid:border-accent";

/** A label above its control. */
function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-label tracking-eyebrow text-text-muted font-mono"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

type Control = HTMLInputElement | HTMLTextAreaElement;

/** Our wording for the browser's "fill this in" bubble, cleared on typing. */
const validity = (message: string) => ({
  onInvalid: (e: React.FormEvent<Control>) =>
    e.currentTarget.setCustomValidity(message),
  onInput: (e: React.FormEvent<Control>) =>
    e.currentTarget.setCustomValidity(""),
});

/**
 * The contact form, sent through Web3Forms with fetch; without JS it posts
 * there directly and Web3Forms shows its own confirmation. Results are
 * announced (a polite status line, an alert for errors) and take focus, so
 * keyboard and screen-reader users land on them.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  // Set by "Send another message"; Name can only take focus once the form is no longer inert.
  const focusNameOnIdle = useRef(false);

  useEffect(() => {
    if (status === "success") {
      successHeadingRef.current?.focus();
    } else if (status === "error") {
      errorRef.current?.focus();
    } else if (status === "idle" && focusNameOnIdle.current) {
      focusNameOnIdle.current = false;
      nameInputRef.current?.focus();
    }
  }, [status]);

  const handleSendAnother = () => {
    formRef.current?.reset();
    focusNameOnIdle.current = true;
    setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.target as HTMLFormElement;
    const botcheck =
      (form.elements.namedItem("botcheck") as HTMLInputElement | null)
        ?.checked ?? false;

    // Honeypot ticked: almost certainly a bot. Skip the request and show the normal success state.
    if (botcheck) {
      setTimeout(() => setStatus("success"), 1200);
      return;
    }

    if (!accessKey) {
      console.error(
        "NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set; contact form is disabled."
      );
      setStatus("error");
      return;
    }

    try {
      // FormData carries access_key from its hidden input. An unchecked
      // checkbox is left out of it, so send the honeypot explicitly. JSON
      // keeps it a real boolean (as in Web3Forms' docs), not "false".
      const payload = { ...Object.fromEntries(new FormData(form)), botcheck };

      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const sent = status === "success";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="lg:pt-8">
        <h3
          id={FORM_HEADING_ID}
          className="font-heading text-h3 scroll-mt-8 font-semibold"
        >
          or send a message
        </h3>
        <p className="text-text-muted mt-3 max-w-[38ch]">
          Tell me what you&apos;re building and where it&apos;s stuck. It goes
          straight to my inbox.
        </p>
      </div>

      <div className="relative">
        {/* A low glow behind the card gives the glass something to show. */}
        <div
          aria-hidden="true"
          className="flame-glow pointer-events-none absolute inset-x-[10%] -top-[10%] bottom-[30%] opacity-20"
        />

        <div className="glass relative rounded-3xl p-6 md:p-8">
          {/* Always rendered so screen readers pick up its text changes. */}
          <p className="sr-only" role="status" aria-live="polite">
            {status === "submitting"
              ? "Sending your message…"
              : sent
                ? "Message sent."
                : ""}
          </p>

          {sent && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
              <CircleCheck
                aria-hidden="true"
                className="text-accent size-10"
                strokeWidth={1.5}
              />
              <h4
                ref={successHeadingRef}
                tabIndex={-1}
                className="font-heading text-h3 mt-5 font-semibold"
              >
                message sent
              </h4>
              <p className="text-text-muted mt-2 max-w-[32ch]">
                I&apos;ll read it and reply to the email you gave.
              </p>
              <button
                type="button"
                onClick={handleSendAnother}
                className="text-label tracking-eyebrow text-text hover:text-accent ease-expo mt-6 inline-flex min-h-11 items-center font-mono underline underline-offset-4 transition-colors duration-200"
              >
                send another message
              </button>
            </div>
          )}

          {/* Hidden, not unmounted, behind the success panel: the card keeps
              its height and "Send another message" gets the fields back. */}
          <form
            ref={formRef}
            method="post"
            action={WEB3FORMS_URL}
            onSubmit={handleSubmit}
            inert={sent}
            aria-labelledby={FORM_HEADING_ID}
            className={cn("flex flex-col gap-5", sent && "invisible")}
          >
            <input type="hidden" name="access_key" value={accessKey} />
            {/* Honeypot: hidden from people, filled by bots. Web3Forms rejects submissions where it is checked. */}
            <input type="checkbox" name="botcheck" hidden autoComplete="off" />
            {status === "error" && (
              <div
                ref={errorRef}
                role="alert"
                tabIndex={-1}
                className="border-accent bg-accent/10 text-text flex gap-3 rounded-xl border px-4 py-3"
              >
                <CircleAlert
                  aria-hidden="true"
                  className="text-accent mt-[0.2em] size-[1.125rem] shrink-0"
                />
                <p>
                  The message didn&apos;t send. Email me directly at{" "}
                  <PlainLink
                    href={`mailto:${profile.links.email}`}
                    className="decoration-accent underline decoration-2 underline-offset-[0.2em]"
                  >
                    {profile.links.email}
                  </PlainLink>
                  .
                </p>
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="name">
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  {...validity("Please enter your name.")}
                  className={field}
                />
              </Field>
              <Field id="contact-email" label="email">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  {...validity("Please enter a valid email address.")}
                  className={field}
                />
              </Field>
            </div>
            <Field id="contact-message" label="message">
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                {...validity("Please write a message.")}
                className={field}
              />
            </Field>

            <Button
              type="submit"
              disabled={status === "submitting"}
              className="mt-1 self-start"
            >
              {status === "submitting" ? "Sending…" : "Send message"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
