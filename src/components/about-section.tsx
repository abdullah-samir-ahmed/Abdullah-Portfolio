import { GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[200px_1fr] md:gap-12">
          <div>
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              About
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-foreground">
              About Me
            </h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a Junior Front-End Developer based in Cairo, Egypt. I
                graduated with a Bachelor&apos;s degree in{" "}
                <span className="font-medium text-foreground">
                  Business Information Systems (BIS)
                </span>{" "}
                from{" "}
                <span className="font-medium text-foreground">
                  Modern Academy
                </span>{" "}
                in May 2025.
              </p>
              <p>
                My focus is on building clean, responsive, and accessible user
                interfaces with modern JavaScript frameworks such as React and
                Next.js. I enjoy turning product requirements into structured,
                maintainable components, integrating REST APIs cleanly, and
                continuously sharpening my craft across TypeScript, state
                management, and UI engineering.
              </p>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-border bg-card px-4 py-3.5">
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="size-4" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-foreground">
                  {PERSONAL_INFO.education.degree}
                </p>
                <p className="text-sm text-muted-foreground">
                  {PERSONAL_INFO.education.institution} &middot; Graduated{" "}
                  {PERSONAL_INFO.education.graduated}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
