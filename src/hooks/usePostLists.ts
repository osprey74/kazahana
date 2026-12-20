import { useInfiniteQuery } from "@tanstack/react-query";
import type { AppBskyFeedGetQuotes } from "@atproto/api";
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
      // `sort` ("top" = by like count, "latest" = newest first) is in the lexicon but not in
      // the schema bundled with @atproto/api 0.20.16, and the XRPC client throws
      // "Invalid query parameter" for keys it does not know. Call the endpoint through the
      // agent's fetch handler instead, which still adds auth and the AppView proxy header.
      const query = new URLSearchParams({ uri, limit: "20", sort });
      if (pageParam) query.set("cursor", pageParam as string);
      const res = await agent.fetchHandler(`/xrpc/app.bsky.feed.getQuotes?${query}`, { method: "GET" });
      if (!res.ok) throw new Error(`getQuotes failed: ${res.status}`);
      return (await res.json()) as AppBskyFeedGetQuotes.OutputSchema;
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.cursor,
    enabled: !!uri,
    staleTime: 30_000,
  });
}
