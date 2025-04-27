
import { useState } from "react";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/ProjectCard";
import { Book, Folder } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const projects = [
  {
    id: 1,
    title: "កម្មវិធីផ្ទាល់ខ្លួន",
    description: "កម្មវិធីផ្ទាល់ខ្លួនដើម្បីតាមដានសុខភាព និងការហាត់ប្រាណប្រចាំថ្ងៃ។",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b",
    technologies: ["React Native", "Firebase", "Expo"],
    demoLink: "https://example.com",
    repoLink: "https://github.com",
    category: "mobile",
  },
  {
    id: 2,
    title: "គេហទំព័រពាណិជ្ជកម្ម",
    description: "គេហទំព័រសម្រាប់ហាងលក់ផលិតផលកសិផល និងអាហារសរីរាង្គ។",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    technologies: ["Next.js", "Tailwind CSS", "Stripe"],
    demoLink: "https://example.com",
    repoLink: "https://github.com",
    category: "web",
  },
  {
    id: 3,
    title: "API សេវាកម្ម",
    description: "បង្កើត REST API សម្រាប់ការគ្រប់គ្រងការបញ្ជាទិញតាមអនឡាញ។",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    technologies: ["Node.js", "Express", "MongoDB"],
    demoLink: "https://example.com",
    repoLink: "https://github.com",
    category: "backend",
  },
  {
    id: 4,
    title: "គម្រោងអភិវឌ្ឍន៍ធ្វើកសិកម្ម",
    description: "កម្មវិធីត្រួតពិនិត្យស្ថានភាពដីនិងការដាំដុះ ប្រើឧបករណ៍ IoT។",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    technologies: ["Python", "Raspberry Pi", "TensorFlow"],
    demoLink: "https://example.com",
    repoLink: "https://github.com",
    category: "other",
  },
  {
    id: 5,
    title: "កម្មវិធីសិក្សា",
    description: "កម្មវិធីរៀនភាសាខ្មែរសម្រាប់ជនបរទេស ដែលប្រើបច្ចេកវិទ្យា AI។",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158",
    technologies: ["Flutter", "Firebase", "NLP"],
    demoLink: "https://example.com",
    repoLink: "https://github.com",
    category: "mobile",
  },
  {
    id: 6,
    title: "រូបូតជជែកកម្សាន្ត",
    description: "រូបូតឆ្លើយឆ្លងសំណួរចម្លើយព័ត៌មានទូទៅដោយប្រើ AI។",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
    technologies: ["JavaScript", "OpenAI", "NLP"],
    demoLink: "https://example.com",
    repoLink: "https://github.com",
    category: "web",
  },
];

const categories = [
  { value: "all", label: "ទាំងអស់" },
  { value: "web", label: "គេហទំព័រ" },
  { value: "mobile", label: "ទូរស័ព្ទ" },
  { value: "backend", label: "ប្រព័ន្ធក្រោយ" },
  { value: "other", label: "ផ្សេងៗ" },
];

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <Book className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          គម្រោង
        </h2>

        {/* Category Filter */}
        <div className="flex justify-center mb-10">
          <Tabs 
            defaultValue="all" 
            value={activeCategory}
            onValueChange={setActiveCategory}
            className="w-full max-w-lg"
          >
            <TabsList className="w-full grid grid-cols-2 md:grid-cols-5 h-auto">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.value}
                  value={category.value}
                  className="py-2 data-[state=active]:bg-khmer-primary data-[state=active]:text-white dark:data-[state=active]:bg-khmer-secondary"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
              demoLink={project.demoLink}
              repoLink={project.repoLink}
              className="h-full"
            />
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center">
          <Button variant="outline" className="group">
            <Folder className="mr-2 h-4 w-4 transition-transform group-hover:rotate-6" />
            មើលគម្រោងទាំងអស់
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
