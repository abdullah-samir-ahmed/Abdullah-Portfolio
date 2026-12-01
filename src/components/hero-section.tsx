import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GitHubIcon, LinkedInIcon } from "@/components/tech-icon";

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_288px]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            <span>{PERSONAL_INFO.location}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
              Hi, I&apos;m {PERSONAL_INFO.name}.
            </h1>
            <p className="font-heading text-lg font-medium text-primary sm:text-xl">
              {PERSONAL_INFO.title}
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {PERSONAL_INFO.heroIntro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg">
              <a href="#projects">
                View My Projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a
                href={PERSONAL_INFO.cvPath}
                download={PERSONAL_INFO.cvFileName}
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </Button>

            <div className="flex items-center gap-1 pl-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="size-10 rounded-lg border border-transparent hover:border-border"
                  >
                    <a
                      href={PERSONAL_INFO.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abdullah Samir on GitHub"
                    >
                      <GitHubIcon className="size-4.5" />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">GitHub</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="size-10 rounded-lg border border-transparent hover:border-border"
                  >
                    <a
                      href={PERSONAL_INFO.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abdullah Samir on LinkedIn"
                    >
                      <LinkedInIcon className="size-4.5" />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">LinkedIn</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>

        <div className="mx-auto w-56 sm:w-64 md:mx-0 md:w-full">
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-border bg-card p-1.5">
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-muted">
              <Image
                src={PERSONAL_INFO.photo}
                alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`}
                fill
                priority
                sizes="(max-width: 768px) 256px, 288px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
