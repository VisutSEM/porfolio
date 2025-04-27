
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import TypewriterEffect from "@/components/TypewriterEffect";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset * 0.5);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const roles = [
    "អ្នកអភិវឌ្ឍន៍កម្មវិធី",
    "អ្នករចនា UI/UX",
    "អ្នកសរសេរកូដ",
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-20 dark:opacity-10">
        <div
          className="absolute inset-0 bg-khmer-primary dark:bg-khmer-secondary"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.2' fill-rule='evenodd'%3E%3Cpath d='M0 20L20 0h20v20L20 40z'/%3E%3C/g%3E%3C/svg%3E\")",
            transform: `translateY(${offset}px)`,
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              សូមស្វាគមន៍មកកាន់គេហទំព័ររបស់ខ្ញុំ​ វិសុត កូនខ្មែរធ្វើបាន
            </h1>
            <div className="flex justify-center mb-6">
              <div className="h-20 md:h-24 flex items-center text-xl md:text-2xl font-medium text-khmer-primary dark:text-khmer-secondary">
                <TypewriterEffect texts={roles} />
              </div>
            </div>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              ស្វែងរកការងារអភិវឌ្ឍន៍កម្មវិធីទំនើប និងការរចនាប្រកបដោយភាពច្នៃប្រឌិត
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                size="lg"
                className="bg-khmer-primary hover:bg-khmer-primary/90 text-white dark:bg-khmer-secondary dark:hover:bg-khmer-secondary/90"
                onClick={scrollToAbout}
              >
                ស្វែងយល់បន្ថែម
              </Button>
              <Button variant="outline" size="lg">
                <a href="#contact">ទំនាក់ទំនងមកខ្ញុំ</a>
              </Button>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Scroll Down"
              onClick={scrollToAbout}
            >
              <ChevronDown className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
