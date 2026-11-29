import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import ProjectsSection from "@/sections/ProjectsSection";
import SkillsSection from "@/sections/SkillsSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import ContactSection from "@/sections/ContactSection";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { useIsMobile } from "@/hooks/use-mobile";
import { usePortfolio } from "@/hooks/use-portfolio";
import { fallbackPortfolio } from "@/data/fallbackPortfolio";

const Index = () => {
  const { data } = usePortfolio();
  const portfolio = data ?? fallbackPortfolio;

  // Add meta tags for SEO
  useEffect(() => {
    document.documentElement.lang = "km";
    document.title = "Visut SEM | Portfolio";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "My Portfolio");
    }
  }, []);

  // Preload local essential images from frontend/public/assets/images
  useEffect(() => {
    const preloadImages = [
      portfolio.profile.hero_image,
      ...portfolio.projects.slice(0, 3).map((project) => project.image),
    ].filter(Boolean);

    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [portfolio.profile.hero_image, portfolio.projects]);

  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen relative">
      <div className="site-shell">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 left-[-8rem] h-96 w-96 rounded-full bg-khmer-primary/15 blur-3xl" />
          <div className="absolute top-1/4 right-[-7rem] h-[28rem] w-[28rem] rounded-full bg-khmer-secondary/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-khmer-accent/15 blur-3xl" />
        </div>

        {/* Custom cursor (desktop only) */}
        {!isMobile && <CustomCursor />}

        <Navbar
          brandInitials={portfolio.profile.brand_initials}
          brandName={portfolio.profile.brand_name}
        />

        <main className="relative">
          <HeroSection profile={portfolio.profile} />
          <AboutSection profile={portfolio.profile} />
          <ProjectsSection projects={portfolio.projects} />
          <SkillsSection skills={portfolio.skills} />
          <TestimonialsSection testimonials={portfolio.testimonials} />
          <ContactSection profile={portfolio.profile} />
        </main>

        <Footer
          socialLinks={portfolio.profile.social_links}
          copyrightName={portfolio.profile.copyright_name}
        />
      </div>
    </div>
  );
};

export default Index;
