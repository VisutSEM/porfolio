import {
  ContactPayload,
  ContactResponse,
  GitHubContributionsData,
  GitHubTechStackData,
  PortfolioData,
  TestimonialPayload,
  TestimonialResponse,
} from "@/types/portfolio";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export class ApiValidationError extends Error {
  errors: Record<string, string[]>;

  constructor(message: string, errors: Record<string, string[]> = {}) {
    super(message);
    this.name = "ApiValidationError";
    this.errors = errors;
  }
}

export async function fetchPortfolio(): Promise<PortfolioData> {
  const response = await fetch(`${API_BASE_URL}/portfolio`, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch portfolio (${response.status})`);
  }

  return response.json() as Promise<PortfolioData>;
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 422) {
      throw new ApiValidationError(
        body.message || "សូមពិនិត្យព័ត៌មានដែលបានបញ្ចូលម្តងទៀត។",
        body.errors || {}
      );
    }
    throw new Error(body.message || `Failed to send message (${response.status})`);
  }

  return body as ContactResponse;
}

export async function submitTestimonial(
  payload: TestimonialPayload
): Promise<TestimonialResponse> {
  const response = await fetch(`${API_BASE_URL}/testimonials`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 422) {
      throw new ApiValidationError(
        body.message || "សូមពិនិត្យព័ត៌មានដែលបានបញ្ចូលម្តងទៀត។",
        body.errors || {}
      );
    }
    throw new Error(body.message || `Failed to submit comment (${response.status})`);
  }

  return body as TestimonialResponse;
}

export async function fetchGitHubTechStack(): Promise<GitHubTechStackData> {
  const response = await fetch(`${API_BASE_URL}/github/tech-stack`, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch GitHub tech stack (${response.status})`);
  }

  return response.json() as Promise<GitHubTechStackData>;
}

export async function fetchGitHubContributions(
  year = "last"
): Promise<GitHubContributionsData> {
  const response = await fetch(
    `${API_BASE_URL}/github/contributions?year=${encodeURIComponent(year)}`,
    {
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch GitHub contributions (${response.status})`);
  }

  return response.json() as Promise<GitHubContributionsData>;
}
