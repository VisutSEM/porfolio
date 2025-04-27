
import { Button } from "@/components/ui/button";
import { FileDown, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <User className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          អំពីខ្ញុំ
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Profile Image */}
          <div className="lg:col-span-1">
            <div className="relative mx-auto max-w-xs">
              <div className="w-full h-64 md:h-80 relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7"
                  alt="រូបថតផលប័ត្រ"
                  className="w-full h-full object-cover rounded-lg shadow-lg"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-3 -right-3 w-full h-full border-4 border-khmer-primary dark:border-khmer-secondary rounded-lg z-0"></div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 bg-khmer-accent dark:bg-khmer-accent/80 rounded-lg z-0"></div>
            </div>
          </div>

          {/* About Content */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              ជម្រាបសួរ! ខ្ញុំឈ្មោះ <span className="text-khmer-primary dark:text-khmer-secondary">សេម​ វិសុត </span>
            </h3>
            
            <p className="mb-4">
              ខ្ញុំជាអ្នកអភិវឌ្ឍន៍កម្មវិធីចំនួន ៥ ឆ្នាំបទពិសោធន៍។ ខ្ញុំមានជំនាញខាងការបង្កើតគេហទំព័រទំនើបៗ និងកម្មវិធីទូរស័ព្ទ។ ខ្ញុំចូលចិត្តដោះស្រាយបញ្ហាកម្មវិធី និងបង្កើតដំណោះស្រាយដែលមានប្រសិទ្ធិភាពខ្ពស់។
            </p>
            
            <p className="mb-4">
              ខ្ញុំបានបញ្ចប់ការសិក្សាថ្នាក់បរិញ្ញាបត្រផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រនៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ។ បច្ចុប្បន្ន ខ្ញុំកំពុងធ្វើការជាមួយបច្ចេកវិទ្យាទំនើបៗដូចជា React, Node.js, និង ឧបករណ៍ AI ជាដើម។
            </p>
            
            <p className="mb-6">
              <span className="font-semibold italic">ចំណាប់អារម្មណ៍ផ្ទាល់ខ្លួន៖</span> ខ្ញុំចូលចិត្តសរសេរកូដនៅពេលយប់ជាមួយកាហ្វេមួយកែវ និងស្តាប់តន្ត្រីសម័យថ្មី។
            </p>

            {/* Skills Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              {[
                { name: "HTML/CSS", level: "ជំនាញខ្ពស់" },
                { name: "JavaScript", level: "ជំនាញខ្ពស់" },
                { name: "React", level: "ជំនាញខ្ពស់" },
                { name: "Node.js", level: "ជំនាញមធ្យម" },
                { name: "PHP", level: "ជំនាញមធ្យម" },
                { name: "Python", level: "ជំនាញមូលដ្ឋាន" },
              ].map((skill, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-1">{skill.name}</h4>
                    <p className="text-xs text-muted-foreground">{skill.level}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CV Button */}
            <Button
              className="bg-khmer-primary hover:bg-khmer-primary/90 text-white dark:bg-khmer-secondary dark:hover:bg-khmer-secondary/90"
            >
              <FileDown className="mr-2 h-4 w-4" /> ទាញយក CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
