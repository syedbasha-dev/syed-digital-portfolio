import { CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { profile, services } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <p className="section-label">About Me</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Turning digital channels into{" "}
            <span className="gradient-text">growth engines</span>
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <FadeIn delay={0.1}>
            <div className="space-y-4 text-muted leading-relaxed">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="glass card-hover rounded-2xl p-8">
              <h3 className="text-lg font-semibold">What I Can Help With</h3>
              <ul className="mt-6 space-y-3">
                {services.map((service) => (
                  <li key={service} className="flex items-start gap-3 text-sm text-muted">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-cyan-400" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
