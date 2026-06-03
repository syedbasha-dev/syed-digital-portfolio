import { BookOpen, GraduationCap, Languages } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/FadeIn";
import { education, languages } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <FadeIn>
          <p className="section-label">Education & Training</p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            Learning path toward{" "}
            <span className="gradient-text">digital excellence</span>
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <StaggerContainer className="space-y-4">
            {education.map((item) => (
              <StaggerItem key={item.degree}>
                <article
                  className={cn(
                    "glass card-hover rounded-2xl p-6",
                    item.highlight && "glow-ring border-cyan-400/20",
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          "rounded-xl p-3",
                          item.highlight
                            ? "bg-cyan-400/10 text-cyan-400"
                            : "bg-white/5 text-muted",
                        )}
                      >
                        {item.highlight ? <BookOpen size={20} /> : <GraduationCap size={20} />}
                      </div>
                      <div>
                        <h3 className="font-semibold">{item.degree}</h3>
                        <p className="mt-1 text-sm text-muted">{item.institution}</p>
                        <p className="mt-2 text-sm text-muted/80">{item.detail}</p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium",
                        item.highlight
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "bg-white/5 text-muted",
                      )}
                    >
                      {item.period}
                    </span>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.2}>
            <div className="glass card-hover h-fit rounded-2xl p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-400">
                  <Languages size={20} />
                </div>
                <h3 className="text-lg font-semibold">Languages</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {languages.map((language) => (
                  <span
                    key={language}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm"
                  >
                    {language}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Comfortable communicating with diverse audiences across English, Tamil, and Hindi —
                an asset for regional and multilingual digital campaigns.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
