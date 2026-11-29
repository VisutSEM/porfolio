
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  brandInitials?: string;
  brandName?: string;
}

const Navbar = ({
  brandInitials = "VS",
  brandName = "វិសុត SEM",
}: NavbarProps) => {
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
      className={`fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 transition-all duration-300 ${
        scrolled
          ? "surface-panel"
          : "bg-white/35 backdrop-blur-xl border border-white/40 dark:bg-slate-950/20 dark:border-white/10"
      }`}
    >
      <div className="px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="text-lg md:text-xl font-bold text-khmer-primary dark:text-khmer-secondary">
            <a href="#hero" className="flex items-center space-x-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-khmer-primary to-khmer-secondary text-base text-white shadow-lg shadow-khmer-primary/20">
                {brandInitials}
              </span>
              <span className="hidden sm:block">{brandName}</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2 rounded-full border border-border/60 bg-background/70 p-1.5 shadow-sm backdrop-blur">
            <button
              onClick={() => scrollToSection("hero")}
              className="rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
            >
              ទំព័រដើម
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
            >
              អំពីខ្ញុំ
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
            >
              គម្រោង
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
            >
              ជំនាញ
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
            >
              មតិយោបល់
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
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
        } transition-all duration-300 overflow-hidden rounded-b-3xl border-x border-b border-white/40 bg-white/85 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4">
          <button
            onClick={() => scrollToSection("hero")}
            className="rounded-2xl px-4 py-3 text-left text-foreground hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
          >
            ទំព័រដើម
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="rounded-2xl px-4 py-3 text-left text-foreground hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
          >
            អំពីខ្ញុំ
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="rounded-2xl px-4 py-3 text-left text-foreground hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
          >
            គម្រោង
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="rounded-2xl px-4 py-3 text-left text-foreground hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
          >
            ជំនាញ
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="rounded-2xl px-4 py-3 text-left text-foreground hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
          >
            មតិយោបល់
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="rounded-2xl px-4 py-3 text-left text-foreground hover:bg-khmer-primary/10 hover:text-khmer-primary dark:hover:bg-khmer-secondary/10 dark:hover:text-khmer-secondary"
          >
            ទំនាក់ទំនង
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
