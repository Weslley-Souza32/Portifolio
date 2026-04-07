import { GithubRepository } from "@/types";

type GithubApiRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  disabled: boolean;
  topics?: string[];
  updated_at: string;
};

const DEFAULT_GITHUB_USERNAME = "Weslley-Souza32";
const PINNED_REPOSITORY_NAMES = [
  "CalculadoraWindowsForms",
  "JogoDaVelhaCSharp",
  "Clima_Tempo",
  "Xadrez-CSharp",
  "LandPage-astronomia",
  "ForcaEmCSharp",
] as const;

export function getGithubUsername() {
  return process.env.GITHUB_USERNAME || DEFAULT_GITHUB_USERNAME;
}

function getGithubHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

function buildRepositoryScore(repository: GithubApiRepository) {
  const starsWeight = repository.stargazers_count * 4;
  const forksWeight = repository.forks_count * 3;
  const descriptionWeight = repository.description ? 2 : 0;
  const homepageWeight = repository.homepage ? 2 : 0;
  const topicWeight = repository.topics?.length ? 1 : 0;

  return starsWeight + forksWeight + descriptionWeight + homepageWeight + topicWeight;
}

function mapRepository(repository: GithubApiRepository, featured: boolean): GithubRepository {
  return {
    id: repository.id,
    name: repository.name,
    description: repository.description,
    htmlUrl: repository.html_url,
    homepage: repository.homepage,
    language: repository.language,
    stargazersCount: repository.stargazers_count,
    forksCount: repository.forks_count,
    updatedAt: repository.updated_at,
    featured,
  };
}

async function fetchGithubRepositoryByName(name: string) {
  const username = getGithubUsername();
  const response = await fetch(`https://api.github.com/repos/${username}/${name}`, {
    headers: getGithubHeaders(),
    next: { revalidate: 3600 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`GitHub repository request failed with status ${response.status}`);
  }

  const repository = (await response.json()) as GithubApiRepository;

  if (repository.fork || repository.archived || repository.disabled) {
    return null;
  }

  return repository;
}

async function fetchGithubRepositoriesPage(page: number, perPage: number) {
  const username = getGithubUsername();

  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=${perPage}&page=${page}`,
    {
      headers: getGithubHeaders(),
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub API request failed with status ${response.status}`);
  }

  return (await response.json()) as GithubApiRepository[];
}

export async function getPinnedGithubRepositories() {
  const repositories = await Promise.all(
    PINNED_REPOSITORY_NAMES.map((repositoryName) => fetchGithubRepositoryByName(repositoryName)),
  );

  return repositories
    .filter((repository): repository is GithubApiRepository => Boolean(repository))
    .map((repository) => mapRepository(repository, true));
}

export async function getPaginatedGithubRepositories(cursor?: string | null, batchSize = 6) {
  let page = Number(cursor || "1");

  if (!Number.isFinite(page) || page < 1) {
    page = 1;
  }

  const collected: GithubApiRepository[] = [];
  let hasMore = true;
  let currentPage = page;

  while (collected.length < batchSize && hasMore) {
    const pageRepositories = await fetchGithubRepositoriesPage(currentPage, batchSize);

    if (pageRepositories.length < batchSize) {
      hasMore = false;
    }

    const filteredRepositories = pageRepositories
      .filter((repository) => !repository.fork)
      .filter((repository) => !repository.archived && !repository.disabled)
      .filter((repository) => !PINNED_REPOSITORY_NAMES.includes(repository.name as never));

    collected.push(...filteredRepositories);
    currentPage += 1;

    if (pageRepositories.length === 0) {
      hasMore = false;
    }
  }

  const repositories = collected
    .sort((left, right) => {
      const leftScore = buildRepositoryScore(left);
      const rightScore = buildRepositoryScore(right);

      if (rightScore !== leftScore) {
        return rightScore - leftScore;
      }

      return new Date(right.updated_at).getTime() - new Date(left.updated_at).getTime();
    })
    .slice(0, batchSize);

  const featuredNames = new Set(
    [...repositories]
      .sort((left, right) => buildRepositoryScore(right) - buildRepositoryScore(left))
      .slice(0, Math.min(3, repositories.length))
      .map((repository) => repository.name),
  );

  return {
    repositories: repositories.map((repository) =>
      mapRepository(repository, featuredNames.has(repository.name)),
    ),
    nextCursor: hasMore ? String(currentPage) : null,
    hasMore,
  };
}
