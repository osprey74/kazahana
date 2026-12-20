import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Virtuoso } from "react-virtuoso";
import { ChatBskyConvoDefs } from "@atproto/api";
import { useConversations } from "../../hooks/useConversations";
import { useDMComposeStore } from "../../stores/dmComposeStore";
import { useCreateGroupStore } from "../../stores/createGroupStore";
import { useAuthStore } from "../../stores/authStore";
import { ConversationItem } from "./ConversationItem";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { Icon } from "../common/Icon";

/** Upper bound on pages loaded for a search, so a huge inbox is not fetched in full. */
const SEARCH_MAX_PAGES = 10;

export function DMListView() {
  const { t } = useTranslation();
  const [scrollParent, setScrollParent] = useState<HTMLElement | null>(null);
  const openCompose = useDMComposeStore((s) => s.open);
  const openCreateGroup = useCreateGroupStore((s) => s.open);
  const myDid = useAuthStore((s) => s.profile?.did);
  const [search, setSearch] = useState("");

  useLayoutEffect(() => {
    setScrollParent(document.querySelector("main"));
  }, []);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useConversations();

  useEffect(() => {
    const handler = () => refetch();
    window.addEventListener("kazahana:refresh", handler);
    return () => window.removeEventListener("kazahana:refresh", handler);
  }, [refetch]);

  const items = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.convos);
  }, [data]);

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Matches a 1:1 chat by the other member's name / handle and a group chat by its name.
  const query = search.trim().toLocaleLowerCase();
  const filtered = useMemo(() => {
    if (!query) return items;
    return items.filter((convo) => {
      if (ChatBskyConvoDefs.isGroupConvo(convo.kind)) {
        return convo.kind.name.toLocaleLowerCase().includes(query);
      }
      return convo.members.some(
        (m) =>
          m.did !== myDid &&
          ((m.displayName ?? "").toLocaleLowerCase().includes(query) ||
            m.handle.toLocaleLowerCase().includes(query)),
      );
    });
  }, [items, query, myDid]);

  // The search only sees loaded conversations, so keep loading while a query is active.
  const pageCount = data?.pages.length ?? 0;
  useEffect(() => {
    if (query && hasNextPage && !isFetchingNextPage && pageCount < SEARCH_MAX_PAGES) {
      fetchNextPage();
    }
  }, [query, hasNextPage, isFetchingNextPage, pageCount, fetchNextPage]);

  if (isLoading) return <LoadingSpinner />;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
        <p>{t("messages.loadFailed")}</p>
        <button
          onClick={() => refetch()}
          className="mt-2 px-4 py-1.5 bg-primary text-white text-sm rounded-btn hover:bg-blue-600"
        >
          {t("common.retry")}
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400 gap-3">
        <p>{t("messages.empty")}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openCompose()}
            className="px-4 py-1.5 bg-primary text-white text-sm rounded-btn hover:bg-blue-600 flex items-center gap-1"
          >
            <Icon name="edit_square" size={16} />
            {t("messages.newMessage")}
          </button>
          <button
            type="button"
            onClick={() => openCreateGroup()}
            className="px-4 py-1.5 border border-border-light dark:border-border-dark text-text-light dark:text-text-dark text-sm rounded-btn hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-1"
          >
            <Icon name="group_add" size={16} />
            {t("messages.group.newGroup")}
          </button>
        </div>
      </div>
    );
  }

  if (!scrollParent) return null;

  return (
    <div>
      <div className="sticky top-0 z-20 bg-white dark:bg-bg-dark px-4 py-2 border-b border-border-light dark:border-border-dark">
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("messages.searchConversations")}
            aria-label={t("messages.searchConversations")}
            className="w-full px-3 py-1.5 pr-8 border border-border-light dark:border-border-dark rounded-btn text-sm bg-transparent text-text-light dark:text-text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
      </div>
      {filtered.length === 0 ? (
        isFetchingNextPage ? (
          <LoadingSpinner />
        ) : (
          <p className="text-center py-8 text-gray-400">{t("search.noResults")}</p>
        )
      ) : (
        <Virtuoso
          customScrollParent={scrollParent}
          data={filtered}
          endReached={loadMore}
          overscan={200}
          itemContent={(_index, item: ChatBskyConvoDefs.ConvoView) => (
            <ConversationItem conversation={item} />
          )}
          components={{
            Footer: () => (isFetchingNextPage ? <LoadingSpinner /> : null),
          }}
        />
      )}
    </div>
  );
}
