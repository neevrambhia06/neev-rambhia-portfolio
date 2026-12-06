"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ArrowRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  // Set by "Send another message"; Name can only take focus once the form is no longer inert.
  const focusNameOnIdle = useRef(false);

  // Move focus to the result so keyboard and screen-reader users land on it.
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
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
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
      const formData = new FormData(form);
      formData.append("access_key", accessKey);
      // An unchecked checkbox is left out of FormData, so send the honeypot explicitly.
      // JSON keeps it a real boolean (as in Web3Forms' docs) rather than the string "false".
      const payload = { ...Object.fromEntries(formData), botcheck };

      const response = await fetch("https://api.web3forms.com/submit", {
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

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bg border-border-strong relative border-t py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <div className="border-border-strong mb-16 flex flex-col justify-between border-b pb-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <h2
              id="contact-heading"
              className="text-h2 font-heading text-text-primary"
            >
              Connect
            </h2>
          </div>
          <p className="text-label text-text-muted hidden font-mono md:block">
            07 / CONTACT
          </p>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col justify-start pt-4">
            <h3 className="text-h3 font-heading text-text-primary mb-6">
              Ready to build?
            </h3>
            <p className="text-text-secondary mb-12 max-w-md text-lg">
              Whether you have a technical challenge, a product idea, or an
              engineering role, my inbox is open.
            </p>

            <div className="mb-16 flex flex-col space-y-6">
              <a
                href={`mailto:${profile.links.email}`}
                className="group flex items-center gap-6"
              >
                <div className="border-border-strong bg-surface group-hover:bg-accent group-hover:border-accent flex h-12 w-12 items-center justify-center rounded-md border transition-colors">
                  <Mail className="text-text-primary group-hover:text-bg h-5 w-5 transition-colors" />
                </div>
                <div>
                  <p className="text-caption text-text-muted mb-1 font-mono">
                    EMAIL
                  </p>
                  <p className="text-body text-text-primary group-hover:text-accent font-medium transition-colors">
                    {profile.links.email}
                  </p>
                </div>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-6"
              >
                <div className="border-border-strong bg-surface group-hover:bg-accent group-hover:border-accent flex h-12 w-12 items-center justify-center rounded-md border transition-colors">
                  <LinkedinIcon className="text-text-primary group-hover:text-bg h-5 w-5 transition-colors" />
                </div>
                <div>
                  <p className="text-caption text-text-muted mb-1 font-mono">
                    LINKEDIN
                  </p>
                  <p className="text-body text-text-primary group-hover:text-accent font-medium transition-colors">
                    Neev Rambhia
                  </p>
                </div>
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-6"
              >
                <div className="border-border-strong bg-surface group-hover:bg-accent group-hover:border-accent flex h-12 w-12 items-center justify-center rounded-md border transition-colors">
                  <GithubIcon className="text-text-primary group-hover:text-bg h-5 w-5 transition-colors" />
                </div>
                <div>
                  <p className="text-caption text-text-muted mb-1 font-mono">
                    GITHUB
                  </p>
                  <p className="text-body text-text-primary group-hover:text-accent font-medium transition-colors">
                    @neevrambhia06
                  </p>
                </div>
              </a>
            </div>

            <div className="border-border-strong mt-8 border-t pt-12">
              <h4 className="font-heading text-text-primary mb-8 text-lg font-bold">
                Frequently Asked Questions
              </h4>
              <div className="flex flex-col gap-6">
                {[
                  {
                    q: "Are you open to full-time engineering roles?",
                    a: "Yes, I am currently exploring full-time opportunities in software engineering and AI/ML, focusing on teams that value rigorous architecture.",
                  },
                  {
                    q: "Do you take on freelance development work?",
                    a: "I occasionally take on selective freelance projects if they align with my technical stack (Next.js, Python, Supabase) and have a well-defined scope.",
                  },
                  {
                    q: "What is your primary technical stack?",
                    a: "My core stack includes TypeScript, React/Next.js, Node.js, and Python. I use Supabase/PostgreSQL for data and often integrate custom ML models.",
                  },
                  {
                    q: "Are you willing to relocate?",
                    a: "Yes, I am open to relocation for the right opportunity, provided it aligns with my long-term career trajectory.",
                  },
                  {
                    q: "How do you approach a new engineering project?",
                    a: "I start with the data model and architecture constraints before writing a single line of UI code. Form follows structural function.",
                  },
                ].map((faq, i) => (
                  <div key={i}>
                    <p className="font-heading text-text-primary mb-1 font-medium">
                      {faq.q}
                    </p>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-border-strong bg-surface relative sticky top-32 h-fit rounded-lg border p-8">
            {/* Always rendered so screen readers pick up its text changes. */}
            <p className="sr-only" role="status" aria-live="polite">
              {status === "submitting"
                ? "Sending your message…"
                : status === "success"
                  ? "Message sent. I'll reply shortly."
                  : ""}
            </p>

            {status === "success" && (
              <div className="bg-bg-elevated/95 absolute inset-0 z-20 flex flex-col items-center justify-center backdrop-blur">
                <div className="border-success text-success mb-6 flex h-16 w-16 items-center justify-center border">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="text-h3 font-heading text-text-primary mb-2 focus:outline-none"
                >
                  Message Sent
                </h3>
                <p className="text-text-secondary max-w-xs text-center">
                  I&apos;ll review your message and reply shortly.
                </p>
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="text-text-primary hover:text-accent mt-8 font-mono text-sm tracking-widest uppercase underline underline-offset-4 transition-colors"
                >
                  Send another message
                </button>
              </div>
            )}

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              inert={status === "success"}
              className="relative z-10 flex flex-col space-y-6"
            >
              {/* Honeypot: hidden from people, filled by bots. Web3Forms rejects submissions where it is checked. */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              {status === "error" && (
                <div
                  ref={errorRef}
                  role="alert"
                  tabIndex={-1}
                  className="bg-error/10 border-error text-error rounded-md border px-4 py-3 text-sm focus:outline-none"
                >
                  Sorry, the message couldn&apos;t be sent. Please email me
                  directly at{" "}
                  <a
                    href={`mailto:${profile.links.email}`}
                    className="underline"
                  >
                    {profile.links.email}
                  </a>
                  .
                </div>
              )}
              <div className="flex flex-col space-y-2">
                <label
                  htmlFor="name"
                  className="text-caption text-text-secondary font-mono uppercase"
                >
                  Name
                </label>
                <input
                  ref={nameInputRef}
                  id="name"
                  name="name"
                  type="text"
                  required
                  onInvalid={(e) =>
                    (e.target as HTMLInputElement).setCustomValidity(
                      "Please enter your name."
                    )
                  }
                  onInput={(e) =>
                    (e.target as HTMLInputElement).setCustomValidity("")
                  }
                  className="bg-bg border-border-strong focus:border-accent focus:ring-accent text-text-primary invalid:focus:border-error invalid:focus:ring-error rounded-md border px-4 py-3 transition-all outline-none focus:ring-1"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label
                  htmlFor="email"
                  className="text-caption text-text-secondary font-mono uppercase"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  onInvalid={(e) =>
                    (e.target as HTMLInputElement).setCustomValidity(
                      "Please enter a valid email address."
                    )
                  }
                  onInput={(e) =>
                    (e.target as HTMLInputElement).setCustomValidity("")
                  }
                  className="bg-bg border-border-strong focus:border-accent focus:ring-accent text-text-primary invalid:focus:border-error invalid:focus:ring-error rounded-md border px-4 py-3 transition-all outline-none focus:ring-1"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label
                  htmlFor="message"
                  className="text-caption text-text-secondary font-mono uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  onInvalid={(e) =>
                    (e.target as HTMLTextAreaElement).setCustomValidity(
                      "Please provide a message."
                    )
                  }
                  onInput={(e) =>
                    (e.target as HTMLTextAreaElement).setCustomValidity("")
                  }
                  className="bg-bg border-border-strong focus:border-accent focus:ring-accent text-text-primary invalid:focus:border-error invalid:focus:ring-error resize-none rounded-md border px-4 py-3 transition-all outline-none focus:ring-1"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="bg-primary hover:bg-primary-hover group mt-4 flex w-full items-center justify-center gap-3 rounded-md px-6 py-4 font-mono font-bold tracking-widest text-white uppercase transition-colors disabled:opacity-50"
              >
                {status === "submitting"
                  ? "Transmitting..."
                  : "Initialize Contact"}
                {status !== "submitting" && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
