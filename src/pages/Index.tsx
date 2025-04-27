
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
    document.title = "គម្រោងផលប័ត្រ - Portfolio Project";
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "ផលប័ត្ររបស់អ្នកអភិវឌ្ឍន៍កម្មវិធី");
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
      {/* Custom cursor (desktop only) */}
      {!isMobile && <CustomCursor />}
      
      <Navbar />
      
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      
      <Footer />
      
      {/* Google Analytics Placeholder */}
      {/* Google Analytics script would go here */}
    </div>
  );
};

export default Index;
