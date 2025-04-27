
import { Github, Linkedin, Twitter, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center">
          {/* Social Media Links */}
          <div className="flex space-x-4 mb-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-khmer-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-khmer-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-khmer-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-center text-muted-foreground mb-6">
            &copy; {currentYear} សម្បត្តិ​កូដ។ រក្សាសិទ្ធិគ្រប់យ៉ាង។
          </p>

          {/* Back to Top Button */}
          <Button
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-khmer-primary hover:text-white"
            onClick={scrollToTop}
            aria-label="ទៅខាងលើ"
          >
            <ArrowUp size={16} />
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
