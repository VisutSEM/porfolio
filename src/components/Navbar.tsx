
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-slate-900/80 shadow-md backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="text-lg md:text-xl font-bold text-khmer-primary dark:text-khmer-secondary">
            <a href="#hero" className="flex items-center space-x-2">
              <span className="text-2xl">👨🏻‍💻</span>
              <span>វិសុត Software Developer</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary link-underline"
            >
              ទំព័រដើម
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary link-underline"
            >
              អំពីខ្ញុំ
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary link-underline"
            >
              គម្រោង
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary link-underline"
            >
              ជំនាញ
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary link-underline"
            >
              មតិយោបល់
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary link-underline"
            >
              ទំនាក់ទំនង
            </button>
          </div>

          {/* Theme Toggle and Mobile Menu Button */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="បិទបើកម៉ឺនុយ"
              onClick={toggleMenu}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden ${
          isOpen
            ? "max-h-96 opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        } transition-all duration-300 overflow-hidden bg-background dark:bg-slate-900`}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
          <button
            onClick={() => scrollToSection("hero")}
            className="py-2 text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary text-left"
          >
            ទំព័រដើម
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="py-2 text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary text-left"
          >
            អំពីខ្ញុំ
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="py-2 text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary text-left"
          >
            គម្រោង
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="py-2 text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary text-left"
          >
            ជំនាញ
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="py-2 text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary text-left"
          >
            មតិយោបល់
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="py-2 text-foreground hover:text-khmer-primary dark:hover:text-khmer-secondary text-left"
          >
            ទំនាក់ទំនង
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
