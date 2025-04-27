import SkillBar from "@/components/SkillBar";
import { Card, CardContent } from "@/components/ui/card";
import { Code } from "lucide-react";

const frontendSkills = [
  { name: "HTML/CSS", percentage: 95 },
  { name: "JavaScript", percentage: 90 },
  { name: "React", percentage: 85 },
  { name: "TypeScript", percentage: 80 },
  { name: "Tailwind CSS", percentage: 90 },
];

const backendSkills = [
  { name: "Node.js", percentage: 75 },
  { name: "Express", percentage: 80 },
  { name: "PHP", percentage: 65 },
  { name: "SQL", percentage: 70 },
  { name: "MongoDB", percentage: 75 },
];

const otherSkills = [
  { name: "Git", percentage: 85 },
  { name: "UI/UX Design", percentage: 75 },
  { name: "Figma", percentage: 70 },
  { name: "Python", percentage: 60 },
  { name: "DevOps", percentage: 55 },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <Code className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          ជំនាញ
        </h2>

        <div className="max-w-4xl mx-auto">
          <p className="text-center text-muted-foreground mb-12">
            ទាំងនេះគឺជាជំនាញសំខាន់ៗរបស់ខ្ញុំ។ ខ្ញុំតែងតែរៀនសូត្រនូវបច្ចេកវិទ្យាថ្មីៗជានិច្ច ដើម្បីឱ្យក្លាយជាអ្នកអភិវឌ្ឍន៍កាន់តែប្រសើរ។
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Frontend Skills */}
            <Card className="shadow-md border-primary/10">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-center">
                  <span className="inline-block bg-khmer-primary/10 dark:bg-khmer-secondary/20 text-khmer-primary dark:text-khmer-secondary p-2 rounded-lg mb-2">
                    💻
                  </span>
                  <br />
                  ផ្នែកខាងមុខ (Frontend)
                </h3>
                {frontendSkills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    percentage={skill.percentage}
                    delay={index * 100}
                  />
                ))}
              </CardContent>
            </Card>

            {/* Backend Skills */}
            <Card className="shadow-md border-primary/10">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-center">
                  <span className="inline-block bg-khmer-primary/10 dark:bg-khmer-secondary/20 text-khmer-primary dark:text-khmer-secondary p-2 rounded-lg mb-2">
                    🛠️
                  </span>
                  <br />
                  ផ្នែកខាងក្រោយ (Backend)
                </h3>
                {backendSkills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    percentage={skill.percentage}
                    delay={index * 100 + 500}
                  />
                ))}
              </CardContent>
            </Card>

            {/* Other Skills */}
            <Card className="shadow-md border-primary/10">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-6 text-center">
                  <span className="inline-block bg-khmer-primary/10 dark:bg-khmer-secondary/20 text-khmer-primary dark:text-khmer-secondary p-2 rounded-lg mb-2">
                    🔧
                  </span>
                  <br />
                  ជំនាញផ្សេងៗ
                </h3>
                {otherSkills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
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
