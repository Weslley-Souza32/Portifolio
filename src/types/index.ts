export type SocialLink = {
  label: string;
  href: string;
};

export type ProjectAccent = "emerald" | "cyan" | "amber";

export type ProjectImagePlaceholder = {
  eyebrow: string;
  title: string;
  caption: string;
};

export type ProjectItem = {
  name: string;
  description: string;
  stack: string[];
  repositoryUrl: string;
  demoUrl?: string;
  featured: boolean;
  status: string;
  accent: ProjectAccent;
  image: ProjectImagePlaceholder;
};

export type GithubRepository = {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  featured: boolean;
};

export type GithubRepositoriesPayload = {
  ok: boolean;
  username: string;
  repositories: GithubRepository[];
  message?: string;
  nextCursor: string | null;
  hasMore: boolean;
};
