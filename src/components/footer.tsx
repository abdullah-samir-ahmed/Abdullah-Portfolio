"use client";

import * as React from "react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/tech-icon";

const emptySubscribe = () => () => {};

export function Footer() {
  const year = React.useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="mt-auto border-t border-border/80 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-0.5">
          <p className="font-heading text-sm font-semibold text-foreground">
            {PERSONAL_INFO.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {PERSONAL_INFO.title} &middot; &copy; {year}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <a
            href={PERSONAL_INFO.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <GitHubIcon className="size-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PERSONAL_INFO.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <LinkedInIcon className="size-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
