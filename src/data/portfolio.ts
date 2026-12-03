import { ProjectItem } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  iconKey:
    | "html5"
    | "css3"
    | "javascript"
    | "typescript"
    | "react"
    | "nextjs"
    | "tailwind"
    | "bootstrap"
    | "sass"
    | "git"
    | "github"
    | "vscode"
    | "redux"
    | "context"
    | "tanstack"
    | "rest";
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const PERSONAL_INFO = {
  name: "Abdullah Samir Ahmed",
  title: "Junior Front-End Developer",
  location: "Cairo, Egypt",
  photo: "/images/cover.PNG",
  cvPath: "/cv/Abdullah-Samir-Ahmed-Salem.pdf",
  cvFileName: "Abdullah Samir Ahmed Salem.pdf",
  heroIntro:
    "I'm a Junior Front-End Developer passionate about building modern, responsive, and user-friendly web applications using React, Next.js, and modern frontend technologies.",
  education: {
    degree: "Bachelor of Business Information Systems (BIS)",
    institution: "Modern Academy",
    graduated: "May 2025",
  },
  social: {
    github: "https://github.com/abdullah-samir-ahmed",
    linkedin: "https://linkedin.com/in/abdullah-samir-ahmed",
    email: "abdullahsamirmoussa@outlook.com",
    isEmailPlaceholder: true,
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    items: [
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      { name: "JavaScript (ES6+)", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Bootstrap 5", iconKey: "bootstrap" },
      { name: "Sass", iconKey: "sass" },
    ],
  },
  {
    title: "Tools & State Management",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Redux Toolkit", iconKey: "redux" },
      { name: "React Context API", iconKey: "context" },
      { name: "TanStack Query (React Query)", iconKey: "tanstack" },
      { name: "REST APIs", iconKey: "rest" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "shopzone",
    title: "ShopZone",
    subtitle: "E-Commerce Store",
    description:
      "A modern e-commerce application built with Next.js, featuring authentication, product browsing, shopping cart, wishlist, checkout, address management, and order management.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NextAuth",
      "TanStack Query",
    ],
    liveUrl: "https://e-commerce-next-js-wine.vercel.app/",
    githubUrl: "https://github.com/abdullah-samir-ahmed/E-Commerce-NextJS",
    screenshot: "/images/projects/E-Commerce.png",
    screenshotPlaceholderPath: "public/images/projects/shopzone.png",
  },
  {
    id: "social-media",
    title: "Social Media Application",
    subtitle: "Community Platform",
    description:
      "A social media application built with React and TypeScript, featuring user authentication, protected routes, posts, comments, and REST API integration.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "TanStack Query",
      "REST APIs",
    ],
    // Replace null with the deployment URL once live
    liveUrl: "https://abdullah-social.vercel.app",
    githubUrl: "https://github.com/abdullah-samir-ahmed/Social-Media-App-",
    screenshot: "/images/projects/Social.png",
    screenshotPlaceholderPath: "public/images/projects/social-media.png",
  },
  // {
  //   id: "Ladndig",
  //   title: "Adasa",
  //   subtitle: "Photography Blog",
  //   description:
  //     "A modern Arabic photography blog built with React, featuring a responsive design, blog listings, and detailed article pages.",
  //   technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
  //   // Replace null with the confirmed deployment URL once live
  //   liveUrl: null,
  //   githubUrl: "https://github.com/abdullahsamirkonji-cloud/Adasa-website",
  //   screenshot: null,
  //   screenshotPlaceholderPath: "public/images/projects/adasa.png",
  // },
  {
    id: "big-landing-page",
    title: "Big Landing Page",
    subtitle: "Multi-Section Responsive Website",
    description:
      "A comprehensive and fully responsive multi-section website built with HTML5, CSS3, and JavaScript, featuring modern layouts, interactive elements, animations, testimonials, pricing plans, and multiple content sections.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://abdullah-samir-ahmed.github.io/Big-Landing-Page/",
    githubUrl: "https://github.com/abdullah-samir-ahmed/Big-Landing-Page",
    screenshot: "/images/projects/big-landing-page.png",
    screenshotPlaceholderPath: "public/images/projects/big-landing-page.png",
  },
];
