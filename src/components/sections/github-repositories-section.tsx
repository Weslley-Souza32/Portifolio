"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { GithubRepositoriesPayload, GithubRepository } from "@/types";

function RepositoryCardSkeleton() {
  return (
    <div className="github-card rounded-[26px] border border-white/10 bg-white/[0.03] p-5 md:p-6">
      <div className="h-5 w-24 animate-pulse rounded-full bg-white/10" />
      <div className="mt-5 h-8 w-2/3 animate-pulse rounded-2xl bg-white/10" />
      <div className="mt-4 h-20 animate-pulse rounded-3xl bg-white/10" />
      <div className="mt-5 flex gap-2">
        <div className="h-8 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="h-8 w-24 animate-pulse rounded-full bg-white/10" />
      </div>
      <div className="mt-6 h-10 w-36 animate-pulse rounded-full bg-white/10" />
    </div>
  );
}

function RepositoryMeta({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2">
      <p className="text-[11px] uppercase tracking-[0.18em] text-white/35">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white/84">{value}</p>
    </div>
  );
}

export function GithubRepositoriesSection() {
  const { copy } = useLocale();
  const [repositories, setRepositories] = useState<GithubRepository[]>([]);
  const [username, setUsername] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    let active = true;

    async function loadRepositories() {
      try {
        setStatus("loading");
        setErrorMessage("");

        const response = await fetch("/api/github/repositories");
        const payload = (await response.json()) as GithubRepositoriesPayload;

        if (!active) {
          return;
        }

        setUsername(payload.username);
        setNextCursor(payload.nextCursor);
        setHasMore(payload.hasMore);

        if (!response.ok || !payload.ok) {
          setRepositories([]);
          setErrorMessage(payload.message || copy.github.errorDescription);
          setStatus("error");
          return;
        }

        setRepositories(payload.repositories);
        setStatus("success");
      } catch {
        if (!active) {
          return;
        }

        setRepositories([]);
        setErrorMessage(copy.github.errorDescription);
        setStatus("error");
      }
    }

    loadRepositories();

    return () => {
      active = false;
    };
  }, [copy.github.errorDescription]);

  async function handleLoadMore() {
    if (!nextCursor || isLoadingMore) {
      return;
    }

    try {
      setIsLoadingMore(true);

      const response = await fetch(
        `/api/github/repositories?mode=more&cursor=${encodeURIComponent(nextCursor)}`,
      );
      const payload = (await response.json()) as GithubRepositoriesPayload;

      if (!response.ok || !payload.ok) {
        throw new Error(payload.message || "Failed to load more repositories");
      }

      setRepositories((currentRepositories) => [
        ...currentRepositories,
        ...payload.repositories.filter(
          (repository) =>
            !currentRepositories.some((currentRepository) => currentRepository.id === repository.id),
        ),
      ]);
      setNextCursor(payload.nextCursor);
      setHasMore(payload.hasMore);
    } catch (error) {
      console.error(error);
      setErrorMessage(copy.github.errorDescription);
    } finally {
      setIsLoadingMore(false);
    }
  }

  return (
    <section id="github" className="border-t border-white/10 py-14 md:py-20">
      <div className="max-w-3xl">
        <span className="eyebrow">{copy.github.eyebrow}</span>
        <h2 className="section-title mt-6">{copy.github.title}</h2>
        <p className="section-copy mt-6">{copy.github.description}</p>
      </div>

      {status === "loading" ? (
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <RepositoryCardSkeleton key={index} />
          ))}
        </div>
      ) : null}

      {status === "error" ? (
        <div className="mt-10 rounded-[28px] border border-rose-400/15 bg-rose-400/[0.06] p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-rose-200/70">
            {copy.github.errorEyebrow}
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">
            {copy.github.errorTitle}
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68">
            {errorMessage || copy.github.errorDescription}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/54">
            {copy.github.errorDetail}
          </p>
        </div>
      ) : null}

      {status === "success" ? (
        <>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/72">
              {copy.github.loadingProfile}: {username}
            </span>
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
              {copy.github.automaticHighlight}
            </span>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {repositories.map((repository) => (
              <article
                key={repository.id}
                className={
                  repository.featured
                    ? "github-card group relative overflow-hidden rounded-[26px] border border-emerald-400/20 bg-emerald-400/[0.07] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft md:p-6"
                    : "github-card group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-soft md:p-6"
                }
              >
                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={
                        repository.featured
                          ? "inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                          : "inline-flex rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/68"
                      }
                    >
                      {repository.featured
                        ? copy.github.featuredBadge
                        : copy.github.publicBadge}
                    </span>
                    <span className="text-xs uppercase tracking-[0.18em] text-white/36">
                      {copy.github.githubLabel}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-2xl font-semibold tracking-tight text-white">
                      {repository.name}
                    </h3>
                    <p className="mt-4 min-h-[84px] text-sm leading-7 text-white/66">
                      {repository.description || copy.github.noDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-xs font-medium text-white/76">
                      {repository.language || copy.github.noLanguage}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-xs font-medium text-white/76">
                      {copy.github.recentlyUpdated}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <RepositoryMeta label={copy.github.stars} value={repository.stargazersCount} />
                    <RepositoryMeta label={copy.github.forks} value={repository.forksCount} />
                    <RepositoryMeta
                      label={copy.github.mainLanguage}
                      value={repository.language || "N/A"}
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={repository.htmlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      {copy.github.repositoryButton}
                    </Link>
                    {repository.homepage ? (
                      <Link
                        href={repository.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200"
                      >
                        {copy.github.demoButton}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {hasMore ? (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoadingMore ? copy.github.loadingMore : copy.github.loadMore}
              </button>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
