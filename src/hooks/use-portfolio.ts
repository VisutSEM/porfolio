import { useQuery } from "@tanstack/react-query";
import { fetchPortfolio } from "@/lib/api";
import { fallbackPortfolio } from "@/data/fallbackPortfolio";
import { PortfolioData } from "@/types/portfolio";

export function usePortfolio() {
  return useQuery<PortfolioData>({
    queryKey: ["portfolio"],
    queryFn: fetchPortfolio,
    placeholderData: fallbackPortfolio,
    staleTime: 60_000,
    retry: 1,
  });
}
