import { NextResponse } from "next/server";
import {
  getGithubUsername,
  getPaginatedGithubRepositories,
  getPinnedGithubRepositories,
} from "@/lib/github";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const cursor = searchParams.get("cursor");
    const mode = searchParams.get("mode");

    if (mode === "more") {
      const paginatedResult = await getPaginatedGithubRepositories(cursor, 6);

      return NextResponse.json({
        ok: true,
        username: getGithubUsername(),
        repositories: paginatedResult.repositories,
        nextCursor: paginatedResult.nextCursor,
        hasMore: paginatedResult.hasMore,
      });
    }

    const repositories = await getPinnedGithubRepositories();

    return NextResponse.json({
      ok: true,
      username: getGithubUsername(),
      repositories,
      nextCursor: "1",
      hasMore: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        ok: false,
        username: getGithubUsername(),
        repositories: [],
        nextCursor: null,
        hasMore: false,
        message: "Nao foi possivel carregar os repositorios do GitHub no momento.",
      },
      { status: 200 },
    );
  }
}
