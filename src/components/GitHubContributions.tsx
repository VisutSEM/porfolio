import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, GitCommitHorizontal } from "lucide-react";
import { fetchGitHubContributions } from "@/lib/api";
import { GitHubContributionDay } from "@/types/portfolio";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-slate-200/80 dark:bg-slate-800/80",
  1: "bg-emerald-200 dark:bg-emerald-950/90 border border-emerald-300/60 dark:border-emerald-800/70",
  2: "bg-emerald-400 dark:bg-emerald-700",
  3: "bg-emerald-500 dark:bg-emerald-500",
  4: "bg-emerald-600 dark:bg-emerald-400",
};

const GitHubContributions = () => {
  const [selectedYear, setSelectedYear] = useState<string>("last");
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["github-contributions", selectedYear],
    queryFn: () => fetchGitHubContributions(selectedYear),
    staleTime: 300_000,
    retry: 1,
  });

  const { weeks, monthLabels } = useMemo(() => {
    const days = data?.days ?? [];
    if (days.length === 0) {
      return { weeks: [] as (GitHubContributionDay | null)[][], monthLabels: [] as { label: string; col: number }[] };
    }

    const firstDate = new Date(`${days[0].date}T00:00:00Z`);
    const leadingBlanks = firstDate.getUTCDay();
    const padded: (GitHubContributionDay | null)[] = [
      ...Array.from({ length: leadingBlanks }, () => null),
      ...days,
    ];

    const groupedWeeks: (GitHubContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) {
        slice.push(null);
      }
      groupedWeeks.push(slice);
    }

    const labels: { label: string; col: number }[] = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, colIndex) => {
      const firstRealDay = week.find((d) => d !== null);
      if (!firstRealDay) return;
      const month = new Date(`${firstRealDay.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        if (labels.length === 0 || colIndex - labels[labels.length - 1].col >= 3) {
          labels.push({ label: MONTHS[month], col: colIndex });
        }
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [data?.days]);

  const availableYears = data?.years ?? [2026, 2025, 2024];

  return (
    <div className="surface-panel mt-14 p-5 md:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-khmer-primary dark:text-khmer-secondary mb-1">
            <GitCommitHorizontal className="h-4 w-4" />
            <span>សកម្មភាព GitHub</span>
          </div>
          <h3 className="text-lg md:text-xl font-bold">
            {isLoading
              ? "កំពុងទាញយកទិន្នន័យ GitHub..."
              : data?.label || "GitHub Contributions"}
          </h3>
        </div>

        {/* Year selector */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedYear("last")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedYear === "last"
                ? "bg-gradient-to-r from-khmer-primary to-khmer-secondary text-white shadow-sm"
                : "border border-border/70 bg-background/70 text-muted-foreground hover:text-foreground"
            }`}
          >
            Last Year
          </button>
          {availableYears.map((yr) => {
            const yrStr = String(yr);
            return (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yrStr)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedYear === yrStr
                    ? "bg-gradient-to-r from-khmer-primary to-khmer-secondary text-white shadow-sm"
                    : "border border-border/70 bg-background/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {yr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="rounded-2xl border border-border/60 bg-background/50 p-4 overflow-x-auto">
        {isLoading ? (
          <div className="h-32 flex items-center justify-center text-sm text-muted-foreground">
            កំពុងផ្ទុកប្រតិទិនសកម្មភាព...
          </div>
        ) : isError || weeks.length === 0 ? (
          <div className="h-28 flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>មិនអាចទាញយកទិន្នន័យ GitHub បាននៅពេលនេះទេ។</span>
            <a
              href="https://github.com/VisutSEM"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-khmer-primary hover:underline dark:text-khmer-secondary"
            >
              បើកប្រវត្តិរូប GitHub ផ្ទាល់ <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="min-w-[680px]">
            {/* Month labels */}
            <div className="flex pl-9 mb-2 text-[11px] text-muted-foreground relative h-4">
              {monthLabels.map((m) => (
                <span
                  key={`${m.label}-${m.col}`}
                  style={{ left: `calc(${m.col} * 14px + 36px)` }}
                  className="absolute top-0"
                >
                  {m.label}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              {/* Weekday labels */}
              <div className="grid grid-rows-7 gap-[3px] text-[11px] text-muted-foreground pr-1 pt-[1px] select-none w-7 shrink-0">
                <span />
                <span className="leading-[11px]">Mon</span>
                <span />
                <span className="leading-[11px]">Wed</span>
                <span />
                <span className="leading-[11px]">Fri</span>
                <span />
              </div>

              {/* Contribution cells */}
              <div className="flex gap-[3px]">
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="grid grid-rows-7 gap-[3px]">
                    {week.map((day, dayIdx) =>
                      day ? (
                        <div
                          key={day.date}
                          title={day.tooltip}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          className={`h-[11px] w-[11px] rounded-[2px] transition-transform duration-150 hover:scale-125 ${
                            LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                          }`}
                        />
                      ) : (
                        <div key={`empty-${weekIdx}-${dayIdx}`} className="h-[11px] w-[11px]" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Legend */}
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
        <div className="min-h-[1.25rem]">
          {hoveredDay ? (
            <span className="font-medium text-foreground">{hoveredDay.tooltip}</span>
          ) : (
            <a
              href={`https://github.com/${data?.username ?? "VisutSEM"}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-khmer-primary dark:hover:text-khmer-secondary transition-colors"
            >
              github.com/{data?.username ?? "VisutSEM"}
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className={`inline-block h-[11px] w-[11px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

export default GitHubContributions;
