import Image from "next/image";
import { Clock, ExternalLink, Image as ImageIcon } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GitHubIcon } from "@/components/tech-icon";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Projects
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-foreground">
              Selected Work
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Real-world front-end applications built with React, Next.js, and
            TypeScript.
          </p>
        </div>

        <div className="space-y-6">
          {PROJECTS.map((project, index) => (
            <Card
              key={project.id}
              className="group overflow-hidden p-4 transition-colors duration-200 hover:border-primary/35 sm:p-5"
            >
              <div className="grid gap-6 md:grid-cols-[290px_1fr] lg:grid-cols-[330px_1fr] md:items-center">
                {/* Project Screenshot or Honest Placeholder */}
                <div className="relative aspect-16/10 w-full overflow-hidden rounded-lg border border-border bg-muted/70">
                  {project.screenshot ? (
                    <Image
                      src={project.screenshot}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 330px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                      <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                        <ImageIcon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-xs font-medium text-foreground">
                          {project.title}
                        </p>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {project.screenshotPlaceholderPath}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-primary">
                          0{index + 1}
                        </span>
                        <h3 className="font-heading text-xl font-semibold text-foreground">
                          {project.title}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          — {project.subtitle}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {project.liveUrl ? (
                      <Button asChild size="sm">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo
                          <ExternalLink
                            className="size-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </Button>
                    ) : (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span tabIndex={0} className="inline-flex">
                            <Button
                              type="button"
                              size="sm"
                              variant="secondary"
                              disabled
                              className="cursor-not-allowed opacity-70"
                            >
                              <Clock className="size-3.5" aria-hidden="true" />
                              Live Demo (Placeholder)
                            </Button>
                          </span>
                        </TooltipTrigger>
                        <TooltipContent>
                          Deployment URL not added yet — update
                          <code>liveUrl</code> in
                          <code>src/data/portfolio.ts</code>
                        </TooltipContent>
                      </Tooltip>
                    )}
                    <Button asChild size="sm" variant="outline">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitHubIcon className="size-3.5" />
                        GitHub Repository
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
