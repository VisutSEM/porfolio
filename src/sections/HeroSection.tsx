import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import TypewriterEffect from "@/components/TypewriterEffect";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { PortfolioProfile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: PortfolioProfile;
}

const HeroSection = ({ profile }: HeroSectionProps) => {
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

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-28 pb-20 md:pt-32"
    >
      <div className="absolute inset-0 z-0 opacity-30 dark:opacity-15">
        <div
          className="absolute inset-0 bg-gradient-to-br from-khmer-primary/25 via-background to-khmer-secondary/15"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.2' fill-rule='evenodd'%3E%3Cpath d='M0 20L20 0h20v20L20 40z'/%3E%3C/g%3E%3C/svg%3E\")",
            transform: `translateY(${offset}px)`,
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-1/2 top-12 h-64 w-64 -translate-x-1/2 rounded-full bg-white/40 blur-3xl dark:bg-white/10" />
        <div className="absolute bottom-8 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-khmer-accent/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-in">
            <div className="mb-6 inline-flex">
              <span className="eyebrow-pill">
                <Sparkles className="h-4 w-4" />
                {profile.badge_text}
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {profile.hero_greeting}
              <span className="block bg-gradient-to-r from-khmer-primary via-khmer-accent to-khmer-secondary bg-clip-text text-transparent">
                {profile.hero_name}
              </span>
            </h1>

            <div className="mt-6 flex min-h-[4.5rem] items-center text-2xl font-semibold text-khmer-primary dark:text-khmer-secondary md:text-3xl">
              <TypewriterEffect texts={profile.roles} />
            </div>

            <p className="section-copy mt-6 max-w-2xl text-left md:text-xl md:mx-0">
              {profile.hero_bio}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-khmer-primary to-khmer-secondary text-white shadow-lg shadow-khmer-primary/20 transition-transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-khmer-primary/30"
                onClick={scrollToAbout}
              >
                ស្វែងយល់បន្ថែម
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-khmer-primary/20 bg-white/70 backdrop-blur hover:border-khmer-primary/50 hover:bg-khmer-primary/5 dark:bg-slate-950/40"
              >
                <a href="#contact">ទំនាក់ទំនងមកខ្ញុំ</a>
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {profile.quick_stats.map((stat) => (
                <div key={stat.label} className="surface-panel p-5 text-left">
                  <div className="text-2xl font-bold text-khmer-primary dark:text-khmer-secondary">
                    {stat.value}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 -rotate-6 rounded-[2.5rem] bg-gradient-to-br from-khmer-primary/20 via-transparent to-khmer-secondary/20 blur-2xl" />
            <div className="surface-panel relative overflow-hidden p-4 md:p-5">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-khmer-primary/20 via-khmer-accent/15 to-khmer-secondary/20" />
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <img
                  src={profile.hero_image}
                  alt="រូបថតផលប័ត្រ"
                  className="h-[26rem] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Scroll Down"
            onClick={scrollToAbout}
            className="rounded-full border border-border/60 bg-white/70 shadow-md backdrop-blur hover:bg-white dark:bg-slate-950/35"
          >
            <ChevronDown className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
