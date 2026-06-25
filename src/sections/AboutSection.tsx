
import { Button } from "@/components/ui/button";
import { FileDown, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  const cvHighlights = [
    {
      title: "Objective",
      description:
        "Motivated junior programmer focused on mobile development and building useful apps.",
    },
    {
      title: "Education",
      description:
        "Bachelor of Software Development at Norton University, 3rd year student.",
    },
    {
      title: "Experience",
      description:
        "Worked on Flutter, Laravel, PHP, freelance design, and customer service roles.",
    },
    {
      title: "Languages",
      description: "Khmer native, English intermediate.",
    },
  ];

  const skills = [
    { name: "Flutter", level: "Framework" },
    { name: "Laravel", level: "Framework" },
    { name: "PHP", level: "Programming" },
    { name: "Java", level: "Programming" },
    { name: "Dart", level: "Programming" },
    { name: "MySQL", level: "Database" },
    { name: "Git / GitHub", level: "Version control" },
    { name: "Windows / macOS", level: "Operating systems" },
  ];

  return (
    <section id="about" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <User className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          អំពីខ្ញុំ
        </h2>

        <p className="section-copy mb-12">
          ខ្ញុំជាសិស្សផ្នែក Software Development ដែលកំពុងបង្កើតជំនាញលើ mobile,
          web និង backend ដោយចូលចិត្តបំលែងគំនិតឲ្យក្លាយជាផលិតផលដែលប្រើបានពិត។
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Profile Image */}
          <div className="lg:col-span-1">
            <div className="relative mx-auto max-w-xs">
              <div className="surface-panel w-full h-72 md:h-84 relative z-10 p-4">
                <img
                  src="https://scontent.fpnh10-1.fna.fbcdn.net/v/t39.30808-1/698372280_1928128917906057_6415649707881003257_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s200x200&_nc_cat=106&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeE2HnNQgJs0EsWLH0hXAn5QsB_rkMA1BtCwH-uQwDUG0CFpIUVvMAvW1FiZV3msVRvJDW2x-bZ3fesP8JieJCNU&_nc_ohc=UzoZPVod3hMQ7kNvwEpGfi4&_nc_oc=AdoxQ0vz8UouvDwyqjKXGfd5nFOja7eepki0-0CYzv96tvo5hN_sSFm_Bk2SEPAA4zc&_nc_zt=24&_nc_ht=scontent.fpnh10-1.fna&_nc_gid=RTg3CQPSvgcR6z5F39oR6g&_nc_ss=7b2a8&oh=00_Af8jEZoPHJnsIehIPMN5XnE32koNNoCMGEZY6rir811IoA&oe=6A42D437"
                  alt="រូបថតផលប័ត្រ"
                  className="w-full h-full object-cover rounded-[1.75rem]"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-khmer-primary/30 dark:border-khmer-secondary/30 rounded-[1.75rem] z-0"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-khmer-accent to-khmer-secondary rounded-[1.5rem] z-0 blur-[1px]"></div>
            </div>
          </div>

          {/* About Content */}
          <div className="lg:col-span-2">
            <div className="surface-panel p-6 md:p-8">
            <h3 className="text-2xl font-bold mb-4">
              ជម្រាបសួរ! ខ្ញុំឈ្មោះ{" "}
              <span className="text-khmer-primary dark:text-khmer-secondary">
                សេម​ វិសុត
              </span>
            </h3>

            <p className="mb-4">
              ខ្ញុំជាអ្នកអភិវឌ្ឍន៍ junior ដែលមានចំណាប់អារម្មណ៍ខ្លាំងលើ mobile
              development និងការបង្កើតកម្មវិធីមានប្រយោជន៍។ ខ្ញុំធ្វើការជាមួយ
              Flutter, Laravel, PHP, និងបច្ចេកវិទ្យាទំនើបៗផ្សេងទៀត។
            </p>

            <p className="mb-4">
              បច្ចុប្បន្ន ខ្ញុំកំពុងសិក្សាថ្នាក់បរិញ្ញាបត្រផ្នែក Software
              Development នៅសាកលវិទ្យាល័យន័រតុន ហើយកំពុងបង្កើតជំនាញបន្ថែមក្នុង
              database, version control, និង application development។
            </p>

            <p className="mb-6">
              <span className="font-semibold italic">ចំណាប់អារម្មណ៍ផ្ទាល់ខ្លួន៖</span>{" "}
              ខ្ញុំចូលចិត្តសរសេរកូដ បង្កើតអ្វីថ្មីៗ និងរៀនបច្ចេកវិទ្យាដែលអាចជួយ
              បង្កើតផលិតផលមានគុណភាព។
            </p>

            {/* CV Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {cvHighlights.map((item) => (
                <Card key={item.title} className="overflow-hidden">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Skills Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {skills.map((skill, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-1">{skill.name}</h4>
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
              <a href="/myCV.pdf" download="Sem-Visut-CV.pdf">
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
