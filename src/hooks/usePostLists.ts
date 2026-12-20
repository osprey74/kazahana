import { useInfiniteQuery } from "@tanstack/react-query";
import { getAgent } from "../lib/agent";

export function useLikes(uri: string) {
  return useInfiniteQuery({
    queryKey: ["likes", uri],
    queryFn: async ({ pageParam }) => {
      const agent = getAgent();
      const res = await agent.getLikes({
        uri,
        limit: 20,
        cursor: pageParam as string | undefined,
      });
      return res.data;
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.cursor,
    enabled: !!uri,
    staleTime: 30_000,
  });
}

export function useRepostedBy(uri: string) {
  return useInfiniteQuery({
    queryKey: ["repostedBy", uri],
    queryFn: async ({ pageParam }) => {
      const agent = getAgent();
      const res = await agent.app.bsky.feed.getRepostedBy({
        uri,
        limit: 20,
        cursor: pageParam as string | undefined,
      });
      return res.data;
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.cursor,
    enabled: !!uri,
    staleTime: 30_000,
  });
}

export type QuotesSort = "top" | "latest";

export function useQuotes(uri: string, sort: QuotesSort = "latest") {
  return useInfiniteQuery({
    queryKey: ["quotes", uri, sort],
    queryFn: async ({ pageParam }) => {
      const agent = getAgent();
      // `sort` ("top" = by like count, "latest" = newest first) is in the lexicon but not
      // yet in the @atproto/api 0.20.16 types, so pass it through a cast.
      const params = {
        uri,
        limit: 20,
        cursor: pageParam as string | undefined,
        sort,
      } as Parameters<typeof agent.app.bsky.feed.getQuotes>[0];
      const res = await agent.app.bsky.feed.getQuotes(params);
      return res.data;
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.cursor,
    enabled: !!uri,
    staleTime: 30_000,
  });
}
