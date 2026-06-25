
import { useEffect, useState } from "react";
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

const Index = () => {
  // Add meta tags for SEO
  useEffect(() => {
    document.documentElement.lang = "km";
    document.title = "Visut SEM | Portfolio";
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "My Portfolio");
    }
  }, []);

  // Preload essential images
  useEffect(() => {
    const preloadImages = [
      "https://images.unsplash.com/photo-1649972904349-6e44c42644a7",
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
    ];
    
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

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

        <Navbar />

        <main className="relative">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
