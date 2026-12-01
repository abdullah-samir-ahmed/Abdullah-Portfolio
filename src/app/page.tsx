import { Separator } from "@/components/ui/separator";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Separator />
        </div>

        <AboutSection />

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Separator />
        </div>

        <SkillsSection />

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Separator />
        </div>

        <ProjectsSection />

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
