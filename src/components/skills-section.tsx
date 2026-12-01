import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SkillIcon } from "@/components/tech-icon";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[200px_1fr] md:gap-12">
          <div>
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Skills
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-foreground">
              Technical Stack
            </h2>
          </div>

          <div className="space-y-8">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.title} className="space-y-3.5">
                <h3 className="font-heading text-sm font-semibold tracking-wide text-foreground">
                  {category.title}
                </h3>

                <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/40 hover:bg-accent/60"
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors group-hover:text-primary">
                        <SkillIcon iconKey={skill.iconKey} className="size-4" />
                      </span>
                      <span className="truncate">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
