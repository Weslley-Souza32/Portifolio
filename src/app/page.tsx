import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { GithubRepositoriesSection } from "@/components/sections/github-repositories-section";
import { Hero } from "@/components/sections/hero";
import { JourneySection } from "@/components/sections/journey-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio profissional",
  description:
    "Portfolio de Weslley Junio Moreira de Souza, desenvolvedor com foco em .NET, React e TypeScript, com experiencia em sistemas web, APIs e software corporativo.",
};

export default function Home() {
  return (
    <LocaleProvider>
      <main className="relative min-h-screen py-4 md:py-8">
        <Container>
          <SiteHeader />
          <div className="page-shell px-6 pb-6 pt-24 md:px-10 md:pb-8 md:pt-28">
            <Hero />
            <AboutSection />
            <TechStackSection />
            <JourneySection />
            <FeaturedProjectsSection />
            <GithubRepositoriesSection />
            <ContactSection />
            <SiteFooter />
          </div>
        </Container>
      </main>
    </LocaleProvider>
  );
}
