import {
  BarChart3,
  Megaphone,
  Palette,
  PenLine,
  Search,
  Share2,
  type LucideIcon,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/FadeIn";
import { skills } from "@/data/profile";

const iconMap: Record<string, LucideIcon> = {
  share2: Share2,
  "pen-line": PenLine,
  search: Search,
  megaphone: Megaphone,
  "bar-chart-3": BarChart3,
  palette: Palette,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <FadeIn>
          <p className="section-label">Skills</p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            Tools & expertise for{" "}
            <span className="gradient-text">modern marketing</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon] ?? Share2;

            return (
              <StaggerItem key={skill.name}>
                <article className="glass card-hover group h-full rounded-2xl p-6">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-cyan-400/10 to-violet-500/10 p-3 text-cyan-400 transition group-hover:from-cyan-400/20 group-hover:to-violet-500/20">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold">{skill.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{skill.description}</p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
