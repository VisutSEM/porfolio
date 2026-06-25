import SkillBar from "@/components/SkillBar";
import { Card, CardContent } from "@/components/ui/card";
import { Code } from "lucide-react";

const frontendSkills = [
  { name: "Flutter", percentage: 95 },
  { name: "Dart", percentage: 90 },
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
    <section id="skills" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <Code className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          ជំនាញ
        </h2>

        <p className="section-copy mb-12">
          ខ្ញុំចូលចិត្តបង្កើតកំណត់ស្តង់ដារដែលអាចបន្តកើនឡើងបាន។ ជំនាញទាំងនេះគឺជា
          ឧបករណ៍ដែលខ្ញុំប្រើសម្រាប់សាងសង់ app ដែលមានប្រសិទ្ធភាព និងស្អាត។
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Frontend Skills */}
            <Card className="surface-panel border-primary/10">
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
            <Card className="surface-panel border-primary/10">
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
            <Card className="surface-panel border-primary/10">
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
