import { ArrowUpRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/FadeIn";
import { projects } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Work() {
  return (
    <section id="work" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <p className="section-label">Portfolio</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Selected{" "}
            <span className="gradient-text">marketing projects</span>
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Training and conceptual projects demonstrating my approach to social media,
            SEO, paid advertising, and brand building.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <article className="glass card-hover group relative overflow-hidden rounded-2xl p-7">
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-60 transition group-hover:opacity-80",
                    project.gradient,
                  )}
                />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={cn("text-xs font-semibold uppercase tracking-wider", project.accent)}>
                        {project.category}
                      </p>
                      <h3 className="mt-2 text-xl font-bold">{project.title}</h3>
                    </div>
                    <span className="rounded-full border border-white/10 p-2 text-muted transition group-hover:border-cyan-400/30 group-hover:text-cyan-400">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
