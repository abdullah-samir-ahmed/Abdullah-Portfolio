export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  /** Set to the deployed URL when ready, or null to show a clear placeholder state. */
  liveUrl: string | null;
  githubUrl: string;
  /** Place real screenshots under public/images/projects/ and set the path here. */
  screenshot: string | null;
  screenshotPlaceholderPath: string;
}

export { cn } from "cn";
