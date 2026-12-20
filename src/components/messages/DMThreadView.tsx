import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChatBskyActorDefs, ChatBskyConvoDefs } from "@atproto/api";
import { useMessages, useSendMessage, useMarkConvoAsRead } from "../../hooks/useMessages";
import { useConvoMembers } from "../../hooks/useGroup";
import { getChatAgent } from "../../lib/chatAgent";
import { useAuthStore } from "../../stores/authStore";
import { MessageBubble, type ReplyTargetSelection } from "./MessageBubble";
import { SystemMessage } from "./SystemMessage";
import { Avatar } from "../common/Avatar";
import { LoadingSpinner } from "../common/LoadingSpinner";
import { Icon } from "../common/Icon";
import { useProfile } from "../../hooks/useProfile";
import { getPronouns } from "../../lib/pronouns";

/** Consecutive messages from the same sender within this window are grouped under one name/avatar. */
const SENDER_RUN_GAP_MS = 5 * 60 * 1000;

export function DMThreadView() {
  const { convoId } = useParams<{ convoId: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const myDid = useAuthStore((s) => s.profile?.did);
  const queryClient = useQueryClient();
  const [text, setText] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [replyTarget, setReplyTarget] = useState<ReplyTargetSelection | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const convoQuery = useQuery({
    queryKey: ["conversation", convoId],
    queryFn: async () => {
      const agent = getChatAgent();
      const res = await agent.chat.bsky.convo.getConvo({ convoId: convoId! });
      return res.data.convo;
    },
    enabled: !!convoId,
  });

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useMessages(convoId!);

  const sendMessage = useSendMessage();
  const markAsRead = useMarkConvoAsRead();

  // Mark as read when viewing
  useEffect(() => {
    if (convoId) markAsRead(convoId);
  }, [convoId, markAsRead]);

  // Poll for new messages
  useEffect(() => {
    if (!convoId) return;
    const id = setInterval(() => refetch(), 15_000);
    return () => clearInterval(id);
  }, [convoId, refetch]);

  const messages = useMemo(() => {
    if (!data?.pages) return [];
    // Messages come newest-first from API; reverse to chronological (oldest first)
    return data.pages
      .flatMap((page) => page.messages)
      .filter(
        (msg) =>
          ChatBskyConvoDefs.isMessageView(msg) ||
          ChatBskyConvoDefs.isDeletedMessageView(msg) ||
          ChatBskyConvoDefs.isSystemMessageView(msg),
      )
      .reverse() as (
      | ChatBskyConvoDefs.MessageView
      | ChatBskyConvoDefs.DeletedMessageView
      | ChatBskyConvoDefs.SystemMessageView
    )[];
  }, [data]);

  const prevMessagesLenRef = useRef(0);
  const prevScrollHeightRef = useRef(0);
  const mainScrollRef = useRef<HTMLElement | null>(null);

  // Resolve the <main> scroll container once
  useEffect(() => {
    mainScrollRef.current = document.querySelector("main");
  }, []);

  // Scroll to bottom on new messages; preserve position when loading older
  useEffect(() => {
    const scrollEl = mainScrollRef.current;
    if (!scrollEl) return;
    const prevLen = prevMessagesLenRef.current;
    prevMessagesLenRef.current = messages.length;

    if (prevLen === 0) {
      // Initial load — scroll to bottom (newest)
      bottomRef.current?.scrollIntoView({ behavior: "instant" });
    } else if (prevScrollHeightRef.current > 0) {
      // Loaded older messages at top — keep scroll position
      const added = scrollEl.scrollHeight - prevScrollHeightRef.current;
      scrollEl.scrollTop += added;
      prevScrollHeightRef.current = 0;
    } else {
      // New message arrived — scroll to bottom
      bottomRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, [messages.length]);

  const handleSend = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed || !convoId) return;
    const replyMessageId = replyTarget?.messageId;
    setText("");
    setSendError(null);
    setReplyTarget(null);
    try {
      await sendMessage.mutateAsync({
        convoId,
        text: trimmed,
        replyToMessageId: replyMessageId,
      });
    } catch (err) {
      setText(trimmed);
      const errorName = (err as { error?: string } | undefined)?.error;
      if (errorName === "ReplyTargetNotFound") {
        setSendError(t("messages.reply.targetNotFound"));
      } else if (replyMessageId && replyTarget) {
        // Non-target errors: restore the reply target so the user can retry
        setReplyTarget(replyTarget);
      }
    }
  }, [text, convoId, sendMessage, replyTarget, t]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [text]);

  const convo = convoQuery.data;
  const group = ChatBskyConvoDefs.isGroupConvo(convo?.kind) ? convo?.kind : null;
  const isGroup = !!group;
  const other = convo?.members.find((m) => m.did !== myDid) ?? convo?.members[0];
  // Chat member views carry no pronouns, so read them from the app profile (1:1 only).
  const otherProfile = useProfile(!isGroup && other ? other.handle : "");
  const otherPronouns =
    otherProfile.data && !otherProfile.data.viewer?.blocking && !otherProfile.data.viewer?.blockedBy
      ? getPronouns(otherProfile.data)
      : undefined;
  const isRequest = convo?.status === "request";
  const isLocked = group?.lockStatus === "locked" || group?.lockStatus === "locked-permanently";

  // Group convos may carry only a subset of members in `convo.members`;
  // merge in the paged member list so senders can be resolved by DID.
  const membersQuery = useConvoMembers(isGroup ? convoId : undefined);
  const memberMap = useMemo(() => {
    const map = new Map<string, ChatBskyActorDefs.ProfileViewBasic>();
    for (const m of convo?.members ?? []) map.set(m.did, m);
    for (const page of membersQuery.data?.pages ?? []) {
      for (const m of page.members) map.set(m.did, m);
    }
    return map;
  }, [convo?.members, membersQuery.data]);
  const memberList = useMemo(() => [...memberMap.values()], [memberMap]);

  // For group convos, mark the first (name) and last (avatar) bubble of each
  // run of consecutive messages from the same sender, like the official app.
  const senderRuns = useMemo(() => {
    const runs = new Map<string, { first: boolean; last: boolean }>();
    if (!isGroup) return runs;
    const senderOf = (i: number) => {
      const m = messages[i];
      if (!m || ChatBskyConvoDefs.isSystemMessageView(m)) return null;
      return (m as ChatBskyConvoDefs.MessageView | ChatBskyConvoDefs.DeletedMessageView).sender.did;
    };
    const continues = (a: number, b: number) =>
      senderOf(a) !== null &&
      senderOf(a) === senderOf(b) &&
      new Date(messages[b].sentAt).getTime() - new Date(messages[a].sentAt).getTime() <
        SENDER_RUN_GAP_MS;
    messages.forEach((m, i) => {
      if (ChatBskyConvoDefs.isSystemMessageView(m)) return;
      runs.set(m.id, { first: !continues(i - 1, i), last: !continues(i, i + 1) });
    });
    return runs;
  }, [isGroup, messages]);

  const handleMuteToggle = useCallback(async () => {
    if (!convoId || !convo) return;
    const agent = getChatAgent();
    if (convo.muted) {
      await agent.chat.bsky.convo.unmuteConvo({ convoId });
    } else {
      await agent.chat.bsky.convo.muteConvo({ convoId });
    }
    convoQuery.refetch();
    setShowMenu(false);
  }, [convoId, convo, convoQuery]);

  const handleLeave = useCallback(async () => {
    if (!convoId) return;
    const confirmMsg = isGroup
      ? t("messages.group.leaveConfirmGroup")
      : t("messages.leaveConfirm");
    if (!confirm(confirmMsg)) return;
    const agent = getChatAgent();
    await agent.chat.bsky.convo.leaveConvo({ convoId });
    queryClient.invalidateQueries({ queryKey: ["conversations"] });
    navigate("/messages");
  }, [convoId, isGroup, t, queryClient, navigate]);

  const handleAccept = useCallback(async () => {
    if (!convoId) return;
    const agent = getChatAgent();
    await agent.chat.bsky.convo.acceptConvo({ convoId });
    convoQuery.refetch();
  }, [convoId, convoQuery]);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white dark:bg-bg-dark flex items-center gap-3 px-4 py-2 border-b border-border-light dark:border-border-dark">
        <button
          onClick={() => navigate("/messages")}
          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
        >
          <Icon name="arrow_back" size={20} />
        </button>
        {isGroup && group ? (
          <button
            type="button"
            onClick={() => navigate(`/messages/${convoId}/settings`)}
            className="flex items-center gap-2 min-w-0 hover:opacity-80 text-left"
            title={t("messages.group.settingsTitle")}
          >
            <div className="w-8 h-8 flex-shrink-0 rounded-full bg-primary/15 dark:bg-primary/25 flex items-center justify-center text-primary">
              <Icon name="group" size={18} />
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-medium text-text-light dark:text-text-dark leading-tight truncate flex items-center gap-1">
                {group.name}
                {isLocked && (
                  <Icon
                    name={group.lockStatus === "locked-permanently" ? "lock" : "lock_outline"}
                    size={12}
                    className="text-gray-400 flex-shrink-0"
                  />
                )}
                {group.unreadJoinRequestCount !== undefined && group.unreadJoinRequestCount > 0 && (
                  <span className="ml-1 text-[10px] bg-red-500 text-white rounded-full px-1.5 leading-tight">
                    {group.unreadJoinRequestCount > 99 ? "99+" : group.unreadJoinRequestCount}
                  </span>
                )}
              </p>
              <p className="text-xs text-gray-400">
                {t("messages.group.memberCount", { count: group.memberCount })}
              </p>
            </div>
          </button>
        ) : other ? (
          <button
            onClick={() => navigate(`/profile/${other.handle}`)}
            className="flex items-center gap-2 hover:opacity-80"
          >
            <Avatar src={other.avatar} alt={other.displayName || other.handle} size="sm" />
            <div className="text-left">
              <p className="text-sm font-medium text-text-light dark:text-text-dark leading-tight">
                {other.displayName || other.handle}
              </p>
              <p className="text-xs text-gray-400">
                @{other.handle}
                {otherPronouns && <span className="ml-2">{otherPronouns}</span>}
              </p>
            </div>
          </button>
        ) : null}
        <div className="ml-auto relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            title="Menu"
          >
            <Icon name="more_vert" size={20} />
          </button>
          {showMenu && (
            <div
              className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 border border-border-light dark:border-border-dark rounded-lg shadow-lg z-10 min-w-[160px]"
              onMouseLeave={() => setShowMenu(false)}
            >
              <button
                onClick={handleMuteToggle}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-text-light dark:text-text-dark hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <Icon name={convo?.muted ? "notifications" : "notifications_off"} size={14} />
                {convo?.muted ? t("messages.unmute") : t("messages.mute")}
              </button>
              <button
                onClick={handleLeave}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-500 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <Icon name="logout" size={14} />
                {t("messages.leave")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Request accept bar */}
      {isRequest && (
        <div className="flex items-center justify-center gap-3 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 border-b border-border-light dark:border-border-dark">
          <span className="text-xs text-gray-500 dark:text-gray-400">{t("messages.requests")}</span>
          <button
            onClick={handleAccept}
            className="px-3 py-1 bg-primary text-white text-xs rounded-btn hover:bg-blue-600"
          >
            {t("messages.accept")}
          </button>
        </div>
      )}

      {/* Messages */}
      <div className="py-2">
        {isLoading && <LoadingSpinner />}
        {isError && (
          <div className="flex flex-col items-center py-8 text-gray-500">
            <p>{t("messages.loadFailed")}</p>
            <button onClick={() => refetch()} className="mt-2 px-4 py-1.5 bg-primary text-white text-sm rounded-btn hover:bg-blue-600">
              {t("common.retry")}
            </button>
          </div>
        )}
        {hasNextPage && (
          <div className="flex justify-center py-2">
            <button
              onClick={() => {
                prevScrollHeightRef.current = mainScrollRef.current?.scrollHeight ?? 0;
                fetchNextPage();
              }}
              disabled={isFetchingNextPage}
              className="text-xs text-primary hover:underline"
            >
              {isFetchingNextPage ? <LoadingSpinner /> : t("messages.loadOlder")}
            </button>
          </div>
        )}
        {messages.map((msg) => {
          if (ChatBskyConvoDefs.isSystemMessageView(msg)) {
            return (
              <SystemMessage
                key={msg.id}
                message={msg}
                members={memberList}
              />
            );
          }
          const nonSystem = msg as
            | ChatBskyConvoDefs.MessageView
            | ChatBskyConvoDefs.DeletedMessageView;
          const run = senderRuns.get(nonSystem.id);
          return (
            <MessageBubble
              key={nonSystem.id}
              message={nonSystem}
              isMine={nonSystem.sender.did === myDid}
              convoId={convoId!}
              senderInfo={
                isGroup && run
                  ? {
                      profile: memberMap.get(nonSystem.sender.did),
                      did: nonSystem.sender.did,
                      showName: run.first,
                      showAvatar: run.last,
                    }
                  : undefined
              }
              onReply={
                ChatBskyConvoDefs.isMessageView(nonSystem)
                  ? (target) => {
                      setReplyTarget(target);
                      setSendError(null);
                      textareaRef.current?.focus();
                    }
                  : undefined
              }
            />
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border-light dark:border-border-dark px-4 py-2">
        {isLocked ? (
          <div className="flex items-center justify-center gap-2 py-2 text-xs text-gray-500 dark:text-gray-400 italic">
            <Icon name="lock" size={14} />
            {group?.lockStatus === "locked-permanently"
              ? t("messages.group.lockedPermanentlyNotice")
              : t("messages.group.lockedNotice")}
          </div>
        ) : (
          <>
            {sendError && (
              <div className="flex items-start gap-2 mb-2 px-3 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-xs text-red-700 dark:text-red-300">
                <Icon name="error" size={14} className="flex-shrink-0 mt-0.5" />
                <span className="flex-1">{sendError}</span>
                <button
                  type="button"
                  onClick={() => setSendError(null)}
                  className="flex-shrink-0 text-red-500 hover:text-red-700"
                  title={t("common.clear")}
                >
                  <Icon name="close" size={14} />
                </button>
              </div>
            )}
            {replyTarget && (
              <div className="flex items-stretch gap-2 mb-2 px-2 py-1.5 bg-gray-50 dark:bg-gray-800/60 rounded-lg">
                <span className="w-0.5 rounded-full bg-primary/60 self-stretch" />
                <div className="flex flex-col min-w-0 flex-1 text-xs">
                  <span className="font-medium text-gray-500 dark:text-gray-400">
                    {t("messages.reply.replyingTo")}
                  </span>
                  <span className={`truncate text-text-light dark:text-text-dark ${replyTarget.isDeleted ? "italic text-gray-400" : ""}`}>
                    {replyTarget.isDeleted ? t("messages.deleted") : replyTarget.preview}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setReplyTarget(null)}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 self-start"
                  title={t("messages.reply.cancel")}
                >
                  <Icon name="close" size={16} />
                </button>
              </div>
            )}
            <div className="flex items-end gap-2">
              <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t("messages.placeholder")}
                rows={1}
                className="flex-1 resize-none bg-gray-100 dark:bg-gray-800 text-text-light dark:text-text-dark text-sm rounded-2xl px-3 py-2 outline-none focus:ring-1 focus:ring-primary scrollbar-thin"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!text.trim() || sendMessage.isPending}
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full disabled:opacity-40 hover:bg-blue-600 transition-colors"
                title={t("messages.placeholder")}
              >
                <Icon name="send" size={18} />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Bottom spacer — half window height so the input can scroll up to center */}
      <div className="h-[50vh]" />
    </div>
  );
}
