import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { resolveProjectAssetImage } from "@/lib/projectImages";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  technologies: string[];
  demoLink?: string;
  repoLink?: string;
  isContribution?: boolean;
  className?: string;
}

const ProjectCard = ({
  image,
  title,
  description,
  technologies,
  demoLink,
  repoLink,
  isContribution = false,
  className = "",
}: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const resolvedImage = resolveProjectAssetImage(title, image);

  return (
    <Card
      className={`overflow-hidden card-effect flex flex-col ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden h-48 md:h-56">
        <img
          src={resolvedImage}
          alt={title}
          onError={(e) => {
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = "1";
              e.currentTarget.src = "/assets/images/projects/project-1.jpg";
            }
          }}
          className={`w-full h-full object-cover object-top transition-transform duration-700 ease-in-out ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-80" : "opacity-60"
          }`}
        ></div>
        {isContribution && (
          <Badge className="absolute top-3 right-3 gap-1 bg-khmer-primary/90 text-white shadow-md backdrop-blur hover:bg-khmer-primary">
            <Users className="h-3 w-3" />
            រួមចំណែក
          </Badge>
        )}
      </div>
      <CardContent className="mt-4 flex-1">
        <h3 className="font-bold text-xl mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between pt-0">
        {demoLink && (
          <Button
            variant="outline"
            size="sm"
            asChild
            className="hover:text-khmer-primary hover:border-khmer-primary"
          >
            <a
              href={demoLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2"
            >
              <ExternalLink size={16} />
              មើលសាកល្បង
            </a>
          </Button>
        )}
        {repoLink && (
          <Button
            variant="outline"
            size="sm"
            asChild
            className="hover:text-khmer-primary hover:border-khmer-primary"
          >
            <a
              href={repoLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2"
            >
              <Github size={16} />
              កូដ
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
