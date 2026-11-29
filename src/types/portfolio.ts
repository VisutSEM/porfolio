export interface QuickStat {
  value: string;
  label: string;
}

export interface CvHighlight {
  title: string;
  description: string;
}

export interface AboutSkillSummary {
  name: string;
  level: string;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface PortfolioProfile {
  id: number;
  badge_text: string;
  brand_initials: string;
  brand_name: string;
  hero_greeting: string;
  hero_name: string;
  roles: string[];
  hero_bio: string;
  hero_image: string;
  availability_label: string;
  availability_text: string;
  quick_stats: QuickStat[];
  about_subtitle: string;
  about_name: string;
  about_image: string;
  about_paragraphs: string[];
  personal_interest: string;
  cv_highlights: CvHighlight[];
  about_skills_summary: AboutSkillSummary[];
  cv_url: string;
  email: string;
  phone: string;
  location: string;
  map_embed_url?: string | null;
  social_links: SocialLinks;
  copyright_name: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demo_link?: string | null;
  repo_link?: string | null;
  category: "web" | "mobile" | "backend" | "tool" | "other" | string;
  sort_order: number;
  is_featured: boolean;
  is_contribution?: boolean;
}

export interface SkillItem {
  id: number;
  name: string;
  category: "frontend" | "backend" | "other" | string;
  percentage: number;
  sort_order: number;
}

export interface SkillsGrouped {
  frontend: SkillItem[];
  backend: SkillItem[];
  other: SkillItem[];
  all: SkillItem[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  testimonial: string;
  image?: string | null;
  sort_order: number;
  created_at?: string;
}

export interface TestimonialPayload {
  name: string;
  email: string;
  role?: string;
  testimonial: string;
}

export interface TestimonialResponse {
  message: string;
  data: TestimonialItem;
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: ProjectItem[];
  skills: SkillsGrouped;
  testimonials: TestimonialItem[];
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  message: string;
  data: {
    id: number;
    name: string;
    email: string;
    message: string;
    created_at: string;
  };
}

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: number;
  tooltip: string;
}

export interface GitHubContributionsData {
  username: string;
  year: string;
  years: number[];
  total: number;
  label: string;
  days: GitHubContributionDay[];
}

export interface GitHubLanguageStat {
  name: string;
  bytes: number;
  percentage: number;
  repos_count: number;
  color: string;
}

export interface GitHubTechnologyStat {
  name: string;
  count: number;
  percentage: number;
}

export interface GitHubTechStackData {
  username: string;
  repos_analyzed: number;
  projects_analyzed: number;
  top_language: string;
  languages: GitHubLanguageStat[];
  technologies: GitHubTechnologyStat[];
}
