"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send, XCircle } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Failed to send message.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <p className="section-label">Contact</p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build your{" "}
            <span className="gradient-text">digital presence</span>
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Open to digital marketing roles, internships, and freelance opportunities.
            Reach out — I&apos;d love to connect.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <FadeIn delay={0.1}>
            <div className="space-y-4">
              <a
                href={profile.social.email}
                className="glass card-hover flex items-center gap-4 rounded-2xl p-5 transition"
              >
                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Email</p>
                  <p className="font-medium">{profile.email}</p>
                </div>
              </a>

              <a
                href={profile.social.phone}
                className="glass card-hover flex items-center gap-4 rounded-2xl p-5 transition"
              >
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-400">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Phone</p>
                  <p className="font-medium">{profile.phone}</p>
                </div>
              </a>

              <div className="glass flex items-start gap-4 rounded-2xl p-5">
                <div className="rounded-xl bg-emerald-400/10 p-3 text-emerald-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Location</p>
                  <p className="font-medium">{profile.location}</p>
                  <p className="mt-1 text-sm text-muted">{profile.address}</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form className="glass rounded-2xl p-8" onSubmit={handleSubmit}>
              <h3 className="text-lg font-semibold">Send a Message</h3>
              <p className="mt-2 text-sm text-muted">
                Messages are sent directly to my Gmail inbox.
              </p>

              <div className="mt-6 space-y-4">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="name" className="mb-2 block text-sm text-muted">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    disabled={status === "loading"}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10 disabled:opacity-60"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm text-muted">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={status === "loading"}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10 disabled:opacity-60"
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    rows={4}
                    disabled={status === "loading"}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10 disabled:opacity-60"
                    placeholder="Tell me about the opportunity..."
                  />
                </div>
              </div>

              {status === "success" && (
                <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                  <CheckCircle2 size={16} />
                  Message sent! I&apos;ll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p className="mt-4 flex items-start gap-2 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                  <XCircle size={16} className="mt-0.5 shrink-0" />
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 py-3.5 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70",
                )}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
