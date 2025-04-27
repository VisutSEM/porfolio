
import { useState, useEffect, useRef } from "react";
import { Progress } from "@/components/ui/progress";

interface SkillBarProps {
  name: string;
  percentage: number;
  delay?: number;
}

const SkillBar = ({ name, percentage, delay = 0 }: SkillBarProps) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (isVisible) {
      timeout = setTimeout(() => {
        setProgress(percentage);
      }, delay);
    }
    return () => clearTimeout(timeout);
  }, [isVisible, percentage, delay]);

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold">{name}</span>
        <span
          className={`transition-opacity duration-500 ${
            progress > 0 ? "opacity-100" : "opacity-0"
          }`}
        >
          {progress}%
        </span>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
};

export default SkillBar;
