"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ArrowRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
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
    const botcheck = (form.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked ?? false;

    // Honeypot ticked: almost certainly a bot. Skip the request and show the normal success state.
    if (botcheck) {
      setTimeout(() => setStatus("success"), 1200);
      return;
    }

    if (!accessKey) {
      console.error("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set; contact form is disabled.");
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
        headers: { "Content-Type": "application/json", Accept: "application/json" },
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
    <section id="contact" aria-labelledby="contact-heading" className="bg-bg py-32 border-t border-border-strong relative">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-border-strong pb-8">
          <div>
            <h2 id="contact-heading" className="text-h2 font-heading text-text-primary">
              Connect
            </h2>
          </div>
          <p className="hidden md:block text-label font-mono text-text-muted">
            07 / CONTACT
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div className="flex flex-col justify-start pt-4">
            <h3 className="text-h3 font-heading text-text-primary mb-6">
              Ready to build?
            </h3>
            <p className="text-text-secondary text-lg mb-12 max-w-md">
              Whether you have a technical challenge, a product idea, or an engineering role, my inbox is open.
            </p>
            
            <div className="flex flex-col space-y-6 mb-16">
              <a href={`mailto:${profile.links.email}`} className="flex items-center gap-6 group">
                <div className="w-12 h-12 flex items-center justify-center border border-border-strong rounded-md bg-surface group-hover:bg-accent group-hover:border-accent transition-colors">
                  <Mail className="w-5 h-5 text-text-primary group-hover:text-bg transition-colors" />
                </div>
                <div>
                  <p className="text-caption font-mono text-text-muted mb-1">EMAIL</p>
                  <p className="text-body font-medium text-text-primary group-hover:text-accent transition-colors">{profile.links.email}</p>
                </div>
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-12 h-12 flex items-center justify-center border border-border-strong rounded-md bg-surface group-hover:bg-accent group-hover:border-accent transition-colors">
                  <LinkedinIcon className="w-5 h-5 text-text-primary group-hover:text-bg transition-colors" />
                </div>
                <div>
                  <p className="text-caption font-mono text-text-muted mb-1">LINKEDIN</p>
                  <p className="text-body font-medium text-text-primary group-hover:text-accent transition-colors">Neev Rambhia</p>
                </div>
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-12 h-12 flex items-center justify-center border border-border-strong rounded-md bg-surface group-hover:bg-accent group-hover:border-accent transition-colors">
                  <GithubIcon className="w-5 h-5 text-text-primary group-hover:text-bg transition-colors" />
                </div>
                <div>
                  <p className="text-caption font-mono text-text-muted mb-1">GITHUB</p>
                  <p className="text-body font-medium text-text-primary group-hover:text-accent transition-colors">@neevrambhia06</p>
                </div>
              </a>
            </div>

            <div className="mt-8 border-t border-border-strong pt-12">
              <h4 className="text-lg font-heading font-bold text-text-primary mb-8">Frequently Asked Questions</h4>
              <div className="flex flex-col gap-6">
                {[
                  { q: "Are you open to full-time engineering roles?", a: "Yes, I am currently exploring full-time opportunities in software engineering and AI/ML, focusing on teams that value rigorous architecture." },
                  { q: "Do you take on freelance development work?", a: "I occasionally take on selective freelance projects if they align with my technical stack (Next.js, Python, Supabase) and have a well-defined scope." },
                  { q: "What is your primary technical stack?", a: "My core stack includes TypeScript, React/Next.js, Node.js, and Python. I use Supabase/PostgreSQL for data and often integrate custom ML models." },
                  { q: "Are you willing to relocate?", a: "Yes, I am open to relocation for the right opportunity, provided it aligns with my long-term career trajectory." },
                  { q: "How do you approach a new engineering project?", a: "I start with the data model and architecture constraints before writing a single line of UI code. Form follows structural function." }
                ].map((faq, i) => (
                  <div key={i}>
                    <p className="font-heading font-medium text-text-primary mb-1">{faq.q}</p>
                    <p className="text-sm text-text-secondary leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-8 border border-border-strong rounded-lg bg-surface relative h-fit sticky top-32">
            {/* Always rendered so screen readers pick up its text changes. */}
            <p className="sr-only" role="status" aria-live="polite">
              {status === "submitting"
                ? "Sending your message…"
                : status === "success"
                  ? "Message sent. I'll reply shortly."
                  : ""}
            </p>

            {status === "success" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg-elevated/95 backdrop-blur z-20">
                <div className="w-16 h-16 border border-success text-success flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="text-h3 font-heading text-text-primary mb-2 focus:outline-none"
                >
                  Message Sent
                </h3>
                <p className="text-text-secondary text-center max-w-xs">I&apos;ll review your message and reply shortly.</p>
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="mt-8 font-mono text-sm tracking-widest uppercase text-text-primary underline underline-offset-4 hover:text-accent transition-colors"
                >
                  Send another message
                </button>
              </div>
            )}

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              inert={status === "success"}
              className="flex flex-col space-y-6 relative z-10"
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
                  className="bg-error/10 border border-error text-error px-4 py-3 rounded-md text-sm focus:outline-none"
                >
                  Sorry, the message couldn&apos;t be sent. Please email me directly at{" "}
                  <a href={`mailto:${profile.links.email}`} className="underline">{profile.links.email}</a>.
                </div>
              )}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-caption font-mono text-text-secondary uppercase">Name</label>
                <input
                  ref={nameInputRef}
                  id="name" name="name" type="text" required
                  onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity("Please enter your name.")}
                  onInput={(e) => (e.target as HTMLInputElement).setCustomValidity("")}
                  className="bg-bg border border-border-strong rounded-md focus:border-accent focus:ring-1 focus:ring-accent outline-none px-4 py-3 text-text-primary transition-all invalid:focus:border-error invalid:focus:ring-error"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-caption font-mono text-text-secondary uppercase">Email</label>
                <input
                  id="email" name="email" type="email" required
                  onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity("Please enter a valid email address.")}
                  onInput={(e) => (e.target as HTMLInputElement).setCustomValidity("")}
                  className="bg-bg border border-border-strong rounded-md focus:border-accent focus:ring-1 focus:ring-accent outline-none px-4 py-3 text-text-primary transition-all invalid:focus:border-error invalid:focus:ring-error"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-caption font-mono text-text-secondary uppercase">Message</label>
                <textarea
                  id="message" name="message" required rows={4}
                  onInvalid={(e) => (e.target as HTMLTextAreaElement).setCustomValidity("Please provide a message.")}
                  onInput={(e) => (e.target as HTMLTextAreaElement).setCustomValidity("")}
                  className="bg-bg border border-border-strong rounded-md focus:border-accent focus:ring-1 focus:ring-accent outline-none px-4 py-3 text-text-primary transition-all resize-none invalid:focus:border-error invalid:focus:ring-error"
                />
              </div>
              
              <button
                type="submit" disabled={status === "submitting"}
                className="w-full bg-primary text-white hover:bg-primary-hover transition-colors py-4 px-6 font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-3 rounded-md group disabled:opacity-50 mt-4"
              >
                {status === "submitting" ? "Transmitting..." : "Initialize Contact"}
                {status !== "submitting" && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
