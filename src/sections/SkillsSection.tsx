import SkillBar from "@/components/SkillBar";
import GitHubTechAnalytics from "@/components/GitHubTechAnalytics";
import { Card, CardContent } from "@/components/ui/card";
import { Code } from "lucide-react";
import { SkillsGrouped } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: SkillsGrouped;
}

const SkillsSection = ({ skills }: SkillsSectionProps) => {
  return (
    <section id="skills" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <Code className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          ជំនាញ
        </h2>

        <p className="section-copy mb-12">
          ទិន្នន័យវិភាគពី GitHub repositories របស់ខ្ញុំ រួមជាមួយបច្ចេកវិទ្យា និងឧបករណ៍
          ដែលខ្ញុំប្រើប្រាស់ញឹកញាប់បំផុតក្នុងការសាងសង់ Mobile, Web និង Backend។
        </p>

        {/* Live GitHub Tech Stack Analytics */}
        <GitHubTechAnalytics />

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Frontend & Mobile Skills */}
            <Card className="surface-panel border-primary/10">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-center">
                  <span className="inline-block bg-khmer-primary/10 dark:bg-khmer-secondary/20 text-khmer-primary dark:text-khmer-secondary p-2 rounded-lg mb-2">
                    💻
                  </span>
                  <br />
                  ផ្នែកខាងមុខ &amp; ទូរស័ព្ទ
                </h3>
                {skills.frontend.map((skill, index) => (
                  <SkillBar
                    key={skill.id}
                    name={skill.name}
                    percentage={skill.percentage}
                    delay={index * 100}
                  />
                ))}
              </CardContent>
            </Card>

            {/* Backend Skills */}
            <Card className="surface-panel border-primary/10">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-center">
                  <span className="inline-block bg-khmer-primary/10 dark:bg-khmer-secondary/20 text-khmer-primary dark:text-khmer-secondary p-2 rounded-lg mb-2">
                    🛠️
                  </span>
                  <br />
                  ផ្នែកខាងក្រោយ (Backend)
                </h3>
                {skills.backend.map((skill, index) => (
                  <SkillBar
                    key={skill.id}
                    name={skill.name}
                    percentage={skill.percentage}
                    delay={index * 100 + 500}
                  />
                ))}
              </CardContent>
            </Card>

            {/* Other Skills */}
            <Card className="surface-panel border-primary/10">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-center">
                  <span className="inline-block bg-khmer-primary/10 dark:bg-khmer-secondary/20 text-khmer-primary dark:text-khmer-secondary p-2 rounded-lg mb-2">
                    🔧
                  </span>
                  <br />
                  ឧបករណ៍ &amp; ប្រព័ន្ធ
                </h3>
                {skills.other.map((skill, index) => (
                  <SkillBar
                    key={skill.id}
                    name={skill.name}
                    percentage={skill.percentage}
                    delay={index * 100 + 1000}
                  />
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
