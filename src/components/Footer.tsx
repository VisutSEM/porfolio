import { Github, Linkedin, Twitter, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/types/portfolio";

interface FooterProps {
  socialLinks?: SocialLinks;
  copyrightName?: string;
}

const Footer = ({
  socialLinks = {
    github: "https://github.com/VisutSEM",
    linkedin:
      "https://www.linkedin.com/in/sem-visut-3960b3275?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    twitter: "https://x.com/thesut4u?s=21",
  },
  copyrightName = "វិសុត​កូដ",
}: FooterProps) => {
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
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-khmer-primary transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            )}
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-khmer-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            )}
            {socialLinks.twitter && (
              <a
                href={socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-khmer-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            )}
          </div>

          {/* Copyright */}
          <p className="text-sm text-center text-muted-foreground mb-6">
            &copy; {currentYear} {copyrightName}។ រក្សាសិទ្ធិគ្រប់យ៉ាង។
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
