import { useQuery } from "@tanstack/react-query";
import { BarChart3, Code2, Cpu, FolderGit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { fetchGitHubTechStack } from "@/lib/api";
import { GitHubTechStackData } from "@/types/portfolio";

const FALLBACK_TECH_STACK: GitHubTechStackData = {
  username: "VisutSEM",
  repos_analyzed: 30,
  projects_analyzed: 23,
  top_language: "Dart",
  languages: [
    { name: "Dart", bytes: 2021140, percentage: 32.1, repos_count: 13, color: "#00B4AB" },
    { name: "TypeScript", bytes: 1127347, percentage: 17.9, repos_count: 7, color: "#3178C6" },
    { name: "HTML", bytes: 765131, percentage: 12.1, repos_count: 20, color: "#E34C26" },
    { name: "PHP", bytes: 753868, percentage: 12.0, repos_count: 4, color: "#777BB4" },
    { name: "Vue", bytes: 630951, percentage: 10.0, repos_count: 3, color: "#41B883" },
    { name: "Blade", bytes: 303271, percentage: 4.8, repos_count: 4, color: "#F7523F" },
    { name: "Rust", bytes: 212401, percentage: 3.4, repos_count: 1, color: "#DEA584" },
    { name: "CSS", bytes: 194118, percentage: 3.1, repos_count: 13, color: "#563D7C" },
  ],
  technologies: [
    { name: "Flutter", count: 10, percentage: 43.5 },
    { name: "Dart", count: 9, percentage: 39.1 },
    { name: "TypeScript", count: 5, percentage: 21.7 },
    { name: "Vite", count: 5, percentage: 21.7 },
    { name: "Laravel", count: 3, percentage: 13.0 },
    { name: "PHP", count: 3, percentage: 13.0 },
    { name: "React", count: 3, percentage: 13.0 },
    { name: "Vue", count: 2, percentage: 8.7 },
  ],
};

function formatCodeSize(bytes: number): string {
  if (bytes >= 1_000_000) {
    return `${(bytes / 1_000_000).toFixed(2)} MB`;
  }
  if (bytes >= 1_000) {
    return `${Math.round(bytes / 1_000)} KB`;
  }
  return `${bytes} B`;
}

const GitHubTechAnalytics = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["github-tech-stack"],
    queryFn: fetchGitHubTechStack,
    placeholderData: FALLBACK_TECH_STACK,
    staleTime: 300_000,
    retry: 1,
  });

  const analytics = data && data.languages.length > 0 ? data : FALLBACK_TECH_STACK;

  return (
    <div className="surface-panel max-w-5xl mx-auto mb-10 p-6 md:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-khmer-primary dark:text-khmer-secondary mb-1">
            <BarChart3 className="h-4 w-4" />
            <span>ការវិភាគបច្ចេកវិទ្យាពី GitHub</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold">
            បច្ចេកវិទ្យាដែលខ្ញុំប្រើប្រាស់ច្រើនជាងគេ
          </h3>
        </div>

        {/* Summary KPI Badges */}
        <div className="flex flex-wrap gap-2.5">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1.5 text-xs">
            <FolderGit2 className="h-3.5 w-3.5 text-khmer-primary dark:text-khmer-secondary" />
            {analytics.repos_analyzed} GitHub Repos
          </Badge>
          <Badge variant="secondary" className="gap-1.5 px-3 py-1.5 text-xs">
            <Code2 className="h-3.5 w-3.5 text-khmer-primary dark:text-khmer-secondary" />
            Top: {analytics.top_language}
          </Badge>
          {isLoading && (
            <Badge variant="outline" className="text-xs">
              កំពុងធ្វើបច្ចុប្បន្នភាព...
            </Badge>
          )}
        </div>
      </div>

      {/* Stacked Language Usage Bar */}
      <div className="mb-6">
        <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-muted/60">
          {analytics.languages.map((lang) => (
            <div
              key={lang.name}
              title={`${lang.name}: ${lang.percentage}% (${lang.repos_count} repos)`}
              style={{
                width: `${Math.max(lang.percentage, 1.5)}%`,
                backgroundColor: lang.color,
              }}
              className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Language Breakdown */}
        <div className="lg:col-span-7 space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            ភាសាសរសេរកូដតាមទិន្នន័យ GitHub
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {analytics.languages.map((lang) => (
              <div
                key={lang.name}
                className="rounded-2xl border border-border/60 bg-background/60 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span>{lang.name}</span>
                  </div>
                  <span className="text-sm font-bold text-khmer-primary dark:text-khmer-secondary">
                    {lang.percentage}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted mb-2">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min(lang.percentage, 100)}%`,
                      backgroundColor: lang.color,
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{lang.repos_count} repositories</span>
                  <span>{formatCodeSize(lang.bytes)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Used Frameworks & Tools */}
        <div className="lg:col-span-5">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5" />
            Framework &amp; Tools ប្រើញឹកញាប់
          </h4>
          <div className="space-y-3 rounded-2xl border border-border/60 bg-background/60 p-4">
            {analytics.technologies.slice(0, 8).map((tech) => (
              <div key={tech.name}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium">{tech.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {tech.count} projects ({tech.percentage}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-khmer-primary to-khmer-secondary transition-all duration-700"
                    style={{ width: `${Math.min(tech.percentage * 2, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GitHubTechAnalytics;
