import { Button } from "@/components/ui/button";
import { FileDown, Mail, MapPin, Sparkles, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PortfolioProfile } from "@/types/portfolio";

interface AboutSectionProps {
  profile: PortfolioProfile;
}

const AboutSection = ({ profile }: AboutSectionProps) => {
  return (
    <section id="about" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <User className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          អំពីខ្ញុំ
        </h2>

        <p className="section-copy mb-12">{profile.about_subtitle}</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Profile Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="relative mx-auto max-w-sm">
              <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] bg-gradient-to-br from-khmer-primary/20 via-khmer-accent/10 to-khmer-secondary/20 blur-2xl" />

              <div className="surface-panel overflow-hidden p-4 md:p-5">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-muted/40 aspect-[4/5]">
                  <img
                    src={profile.about_image}
                    alt={profile.about_name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 space-y-3 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight">
                        {profile.about_name}
                      </h3>
                      {profile.roles[0] && (
                        <p className="text-sm font-medium text-khmer-primary dark:text-khmer-secondary">
                          {profile.roles[0]}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-khmer-primary/20 bg-khmer-primary/10 px-3 py-1 text-xs font-semibold text-khmer-primary dark:border-khmer-secondary/25 dark:bg-khmer-secondary/15 dark:text-khmer-secondary">
                      <Sparkles className="h-3 w-3" />
                      {profile.brand_initials}
                    </span>
                  </div>

                  <div className="space-y-2 border-t border-border/60 pt-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0 text-khmer-primary dark:text-khmer-secondary" />
                      <span>{profile.location}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-khmer-primary dark:text-khmer-secondary" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="truncate transition-colors hover:text-foreground"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="lg:col-span-8">
            <div className="surface-panel p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-4">
                ជម្រាបសួរ! ខ្ញុំឈ្មោះ{" "}
                <span className="text-khmer-primary dark:text-khmer-secondary">
                  {profile.about_name}
                </span>
              </h3>

              {profile.about_paragraphs.map((paragraph, index) => (
                <p key={index} className="mb-4 leading-relaxed text-foreground/90">
                  {paragraph}
                </p>
              ))}

              <p className="mb-6 leading-relaxed text-foreground/90">
                <span className="font-semibold italic">ចំណាប់អារម្មណ៍ផ្ទាល់ខ្លួន៖</span>{" "}
                {profile.personal_interest}
              </p>

              {/* CV Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {profile.cv_highlights.map((item) => (
                  <Card key={item.title} className="overflow-hidden border-border/60 bg-background/60">
                    <CardContent className="p-4">
                      <h4 className="font-semibold mb-1 text-khmer-primary dark:text-khmer-secondary">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Skills Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {profile.about_skills_summary.map((skill, index) => (
                  <Card key={index} className="overflow-hidden border-border/60 bg-background/60">
                    <CardContent className="p-3.5">
                      <h4 className="font-medium text-sm mb-0.5">{skill.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {skill.level}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* CV Button */}
              <Button
                asChild
                className="bg-gradient-to-r from-khmer-primary to-khmer-secondary text-white shadow-lg shadow-khmer-primary/20 hover:shadow-xl hover:shadow-khmer-primary/25"
              >
                <a href={profile.cv_url} download="Sem-Visut-CV.pdf">
                  <FileDown className="mr-2 h-4 w-4" /> ទាញយក CV
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
