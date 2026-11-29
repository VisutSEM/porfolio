import { useState } from "react";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/ProjectCard";
import GitHubContributions from "@/components/GitHubContributions";
import { Book, Folder, Github } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubUrl?: string;
}

const categories = [
  { value: "all", label: "ទាំងអស់" },
  { value: "mobile", label: "ទូរស័ព្ទ" },
  { value: "web", label: "គេហទំព័រ" },
  { value: "backend", label: "ប្រព័ន្ធក្រោយ" },
  { value: "tool", label: "ឧបករណ៍" },
  { value: "contributed", label: "រួមចំណែក" },
];

const INITIAL_VISIBLE_COUNT = 6;

const ProjectsSection = ({
  projects,
  githubUrl = "https://github.com/VisutSEM?tab=repositories",
}: ProjectsSectionProps) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : activeCategory === "contributed"
        ? projects.filter((project) => Boolean(project.is_contribution))
        : projects.filter((project) => project.category === activeCategory);

  const displayedProjects =
    activeCategory === "all" && !showAll
      ? filteredProjects.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredProjects;

  const handleCategoryChange = (value: string) => {
    setActiveCategory(value);
    if (value !== "all") {
      setShowAll(false);
    }
  };

  return (
    <section id="projects" className="py-20">
      <div className="container-custom">
        <h2 className="section-heading">
          <span className="inline-block">
            <Book className="inline-block mr-2 h-8 w-8 text-khmer-primary dark:text-khmer-secondary" />
          </span>
          គម្រោង
        </h2>

        <p className="section-copy mb-12">
          ខាងក្រោមគឺជាគម្រោងពិតពី GitHub និងគម្រោងដែលខ្ញុំបានចូលរួមសហការអភិវឌ្ឍ
          ដោយបែងចែកតាមប្រភេទដូចជា Mobile App, Web, Backend, Tool និងការរួមចំណែក។
        </p>

        {/* Category Filter */}
        <div className="surface-panel mx-auto mb-10 max-w-5xl p-3">
          <Tabs
            defaultValue="all"
            value={activeCategory}
            onValueChange={handleCategoryChange}
            className="w-full"
          >
            <TabsList className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 h-auto rounded-[1.25rem] bg-transparent p-0">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.value}
                  value={category.value}
                  className="rounded-[1rem] py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-khmer-primary data-[state=active]:to-khmer-secondary data-[state=active]:text-white"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {displayedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
              demoLink={project.demo_link ?? undefined}
              repoLink={project.repo_link ?? undefined}
              isContribution={Boolean(project.is_contribution)}
              className="h-full"
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {activeCategory === "all" && filteredProjects.length > INITIAL_VISIBLE_COUNT && (
            <Button
              variant="outline"
              onClick={() => setShowAll((prev) => !prev)}
              className="group border-khmer-primary/20 bg-white/70 backdrop-blur hover:border-khmer-primary/40 hover:bg-khmer-primary/5 dark:bg-slate-950/40"
            >
              <Folder className="mr-2 h-4 w-4 transition-transform group-hover:rotate-6" />
              {showAll
                ? "បង្ហាញតិច"
                : `មើលគម្រោងទាំងអស់ (${filteredProjects.length})`}
            </Button>
          )}

          <Button
            variant="outline"
            asChild
            className="group border-khmer-primary/20 bg-white/70 backdrop-blur hover:border-khmer-primary/40 hover:bg-khmer-primary/5 dark:bg-slate-950/40"
          >
            <a href={githubUrl} target="_blank" rel="noreferrer">
              <Github className="mr-2 h-4 w-4" />
              មើលនៅលើ GitHub
            </a>
          </Button>
        </div>

        {/* GitHub Contribution Heatmap */}
        <GitHubContributions />
      </div>
    </section>
  );
};

export default ProjectsSection;
