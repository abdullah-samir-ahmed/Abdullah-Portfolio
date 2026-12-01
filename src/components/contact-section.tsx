"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GitHubIcon, LinkedInIcon } from "@/components/tech-icon";

export function ContactSection() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-9">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                Contact
              </p>
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                Let&apos;s Connect
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                Have a project in mind or looking for a Junior Front-End
                Developer? Feel free to get in touch.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap md:flex-col md:items-end">
              <div className="flex items-center gap-1.5">
                <Button asChild>
                  <a href={`mailto:${PERSONAL_INFO.social.email}`}>
                    <Mail className="size-4" aria-hidden="true" />
                    {PERSONAL_INFO.social.email}
                  </a>
                </Button>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <Check className="size-4 text-primary" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {copied ? "Copied!" : "Copy email"}
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button asChild variant="outline" size="sm">
                  <a
                    href={PERSONAL_INFO.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon className="size-3.5" />
                    GitHub
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                </Button>

                <Button asChild variant="outline" size="sm">
                  <a
                    href={PERSONAL_INFO.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedInIcon className="size-3.5" />
                    LinkedIn
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
