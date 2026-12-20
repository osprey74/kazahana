import { useState, useRef, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { openUrl } from "@tauri-apps/plugin-opener";
import { useComposeStore } from "../../stores/composeStore";
import { useCreatePost, VideoUploadError } from "../../hooks/usePost";
import { useOgp } from "../../hooks/useOgp";
import { extractUrl } from "../../lib/ogp";
import { useSearchActorsTypeahead } from "../../hooks/useSearch";
import { useAuthStore } from "../../stores/authStore";
import { useSettingsStore } from "../../stores/settingsStore";
import { useWatermarkStore } from "../../stores/watermarkStore";
import { applyWatermark } from "../../lib/watermark";
import { WatermarkConfirmModal } from "../WatermarkConfirmModal";
import { ImageUpload, MAX_IMAGES, type ImageFile } from "./ImageUpload";
import { ImageEditModal } from "./ImageEditModal";
import { VideoUpload, type VideoFile } from "./VideoUpload";
import { DraftListModal } from "./DraftListModal";
import { Avatar } from "../common/Avatar";
import { Icon } from "../common/Icon";
import { LinkCard } from "../common/LinkCard";
import { useDraftStore, compressForDraft, dataUrlToFile, type PostDraft } from "../../stores/draftStore";
import { compressImageFile, getImageDimensions } from "../../lib/imageCompress";

const MAX_GRAPHEMES = 300;
const IMAGE_ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

function countGraphemes(text: string): number {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter("ja", { granularity: "grapheme" });
    return [...segmenter.segment(text)].length;
  }
  return [...text].length;
}

/** Extract mention query from text at cursor position */
function getMentionQuery(text: string, cursorPos: number): { query: string; atIndex: number } | null {
  const before = text.substring(0, cursorPos);
  const lastAt = before.lastIndexOf("@");
  if (lastAt === -1) return null;

  // @ must be at start or preceded by whitespace/newline
  if (lastAt > 0 && !/\s/.test(before[lastAt - 1])) return null;

  const query = before.substring(lastAt + 1);
  // No spaces allowed in mention query
  if (/\s/.test(query)) return null;

  return { query, atIndex: lastAt };
}

/** Get video aspect ratio from a File */
function getVideoAspectRatio(file: File): Promise<{ width: number; height: number } | undefined> {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      const { videoWidth, videoHeight } = video;
      URL.revokeObjectURL(video.src);
      if (videoWidth && videoHeight) {
        resolve({ width: videoWidth, height: videoHeight });
      } else {
        resolve(undefined);
      }
    };
    video.onerror = () => {
      URL.revokeObjectURL(video.src);
      resolve(undefined);
    };
    video.src = URL.createObjectURL(file);
  });
}

export function ComposeModal() {
  const { t } = useTranslation();
  const { isOpen, replyTo, quoteTo, initialText, close } = useComposeStore();
  const createPost = useCreatePost();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [cursorPos, setCursorPos] = useState(0);
  const [images, setImages] = useState<ImageFile[]>([]);
  const [video, setVideo] = useState<VideoFile | null>(null);
  const [videoAspectRatio, setVideoAspectRatio] = useState<{ width: number; height: number } | undefined>();
  const [videoProgress, setVideoProgress] = useState<{ progress: number; state: string } | null>(null);
  const [imageProgress, setImageProgress] = useState<{ current: number; total: number } | null>(null);
  const [replyGate, setReplyGate] = useState<"everyone" | "mention" | "follower" | "following" | "nobody">("everyone");
  const [disableQuote, setDisableQuote] = useState(false);
  const [mentionIndex, setMentionIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [showDraftList, setShowDraftList] = useState(false);
  const [showDraftImageWarning, setShowDraftImageWarning] = useState(false);
  const [showWatermarkConfirm, setShowWatermarkConfirm] = useState(false);
  const [watermarkedPreviews, setWatermarkedPreviews] = useState<string[]>([]);
  const [watermarkedImages, setWatermarkedImages] = useState<ImageFile[]>([]);
  const saveDraft = useDraftStore((s) => s.saveDraft);
  const wmSettings = useWatermarkStore((s) => s.settings);
  const handle = useAuthStore((s) => s.profile?.handle ?? "");
  const confirmDraftImageQuality = useSettingsStore((s) => s.confirmDraftImageQuality);
  const longFormServiceUrl = useSettingsStore((s) => s.longFormServiceUrl);

  // External link preview (Standard Site aware, OGP fallback)
  const { detectedUrl, preview, isLoading: ogpLoading, fetchCard, fetchCardForUrl, dismiss: dismissPreview, reset: resetPreview } = useOgp(text);

  // Mention autocomplete
  const mentionInfo = getMentionQuery(text, cursorPos);
  const mentionQuery = mentionInfo?.query ?? "";
  const { data: mentionResults } = useSearchActorsTypeahead(mentionQuery);
  const showMention = !!(mentionInfo && mentionQuery.length > 0 && mentionResults && mentionResults.length > 0);

  const graphemeCount = countGraphemes(text);
  const isOverLimit = graphemeCount > MAX_GRAPHEMES;
  const canPost = text.trim().length > 0 && !isOverLimit && !createPost.isPending;

  // Close modal on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !createPost.isPending) {
        close();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, close, createPost.isPending]);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setText(initialText ?? "");
      setCursorPos(0);
      setImages([]);
      setVideo(null);
      setVideoAspectRatio(undefined);
      setVideoProgress(null);
      setImageProgress(null);
      setReplyGate("everyone");
      setDisableQuote(false);
      setMentionIndex(0);
      setShowDraftList(false);
      createPost.reset();
      resetPreview();
      // Auto-fetch OGP card for deep-link URLs
      if (initialText) {
        const url = extractUrl(initialText);
        if (url) fetchCardForUrl(url);
      }
    }
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reset mention index when results change
  useEffect(() => {
    setMentionIndex(0);
  }, [mentionResults]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    setCursorPos(e.target.selectionStart);
  };

  const handleAddImages = useCallback((files: File[]) => {
    const newImages: ImageFile[] = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      preview: URL.createObjectURL(file),
      alt: "",
    }));
    setImages((prev) => [...prev, ...newImages]);
  }, []);

  /** Compress files that exceed the upload limit and add them as images. */
  const compressAndAddImages = useCallback(async (rawFiles: File[]) => {
    // Drops on ImageUpload's inner zone stop propagation, so the outer modal
    // drop handler never runs. Clear the overlay here so every input path wins.
    setIsDragging(false);
    setIsCompressing(true);
    try {
      const compressed: File[] = [];
      for (const file of rawFiles) {
        compressed.push(await compressImageFile(file));
      }
      if (compressed.length > 0) handleAddImages(compressed);
    } finally {
      setIsCompressing(false);
    }
  }, [handleAddImages]);

  const handlePaste = useCallback(async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    // Handle clipboard image paste (screenshots, copied images)
    if (!video && images.length < MAX_IMAGES) {
      const imageItems = Array.from(e.clipboardData.items).filter(
        (item) => item.kind === "file" && IMAGE_ACCEPTED.includes(item.type),
      );
      if (imageItems.length > 0) {
        e.preventDefault();
        const rawFiles: File[] = [];
        for (const item of imageItems) {
          const raw = item.getAsFile();
          if (raw) rawFiles.push(raw);
        }
        if (rawFiles.length > 0) compressAndAddImages(rawFiles);
        return;
      }
    }

    // Handle text paste (URL → OGP link card)
    const pasted = e.clipboardData.getData("text");
    if (!pasted) return;
    const url = extractUrl(pasted);
    if (!url) return;
    // preview/images/video/quote already present → skip
    if (preview || images.length > 0 || video || quoteTo) return;
    fetchCardForUrl(url);
  }, [fetchCardForUrl, preview, images.length, video, quoteTo, compressAndAddImages]);

  const handleSelect = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    setCursorPos((e.target as HTMLTextAreaElement).selectionStart);
  };

  const insertMention = useCallback((handle: string) => {
    const info = getMentionQuery(text, cursorPos);
    if (!info) return;

    const newText =
      text.substring(0, info.atIndex) +
      "@" + handle + " " +
      text.substring(info.atIndex + 1 + info.query.length);

    setText(newText);
    const newCursorPos = info.atIndex + 1 + handle.length + 1;
    setCursorPos(newCursorPos);

    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 0);
  }, [text, cursorPos]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Alt+Enter to submit post
    if (e.altKey && e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
      return;
    }

    if (!showMention || !mentionResults) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setMentionIndex((i) => (i + 1) % mentionResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setMentionIndex((i) => (i - 1 + mentionResults.length) % mentionResults.length);
    } else if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      insertMention(mentionResults[mentionIndex].handle);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setCursorPos(0); // Force close dropdown
    }
  };

  const handleRemoveImage = useCallback((id: string) => {
    setImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img) URL.revokeObjectURL(img.preview);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const handleUpdateImageAlt = useCallback((id: string, alt: string) => {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, alt } : img)));
  }, []);

  const handleEditImage = useCallback((id: string) => {
    setEditingImageId(id);
  }, []);

  const handleEditApply = useCallback(async (editedFile: File) => {
    const compressed = await compressImageFile(editedFile);
    setImages((prev) => prev.map((img) => {
      if (img.id !== editingImageId) return img;
      URL.revokeObjectURL(img.preview);
      return { ...img, file: compressed, preview: URL.createObjectURL(compressed) };
    }));
    setEditingImageId(null);
  }, [editingImageId]);

  const handleSelectVideo = useCallback(async (file: File) => {
    const preview = URL.createObjectURL(file);
    setVideo({ file, preview, alt: "" });
    const ratio = await getVideoAspectRatio(file);
    setVideoAspectRatio(ratio);
  }, []);

  const handleRemoveVideo = useCallback(() => {
    if (video) URL.revokeObjectURL(video.preview);
    setVideo(null);
    setVideoAspectRatio(undefined);
    setVideoProgress(null);
  }, [video]);

  const handleUpdateVideoAlt = useCallback((alt: string) => {
    setVideo((prev) => prev ? { ...prev, alt } : null);
  }, []);

  const executeSaveDraft = async () => {
    const draftImages = await Promise.all(
      images.map(async (img) => ({
        dataUrl: await compressForDraft(img.file),
        alt: img.alt,
      })),
    );
    saveDraft({
      text,
      images: draftImages,
      replyTo: replyTo,
      quoteTo: quoteTo,
      ogpUrl: preview?.external.uri ?? null,
      threadgate: replyGate,
      disableQuote,
    });
    images.forEach((img) => URL.revokeObjectURL(img.preview));
    if (video) URL.revokeObjectURL(video.preview);
    close();
  };

  const handleSaveDraft = () => {
    if (images.length > 0 && confirmDraftImageQuality) {
      setShowDraftImageWarning(true);
      return;
    }
    executeSaveDraft();
  };

  const handleLoadDraft = (draft: PostDraft) => {
    setText(draft.text);
    // Restore images from draft thumbnails
    const restored: ImageFile[] = draft.images.map((di) => {
      const file = dataUrlToFile(di.dataUrl);
      return {
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
        alt: di.alt,
      };
    });
    setImages(restored);
    setVideo(null);
    setVideoAspectRatio(undefined);
    setReplyGate(draft.threadgate);
    setDisableQuote(draft.disableQuote);
    if (draft.ogpUrl) fetchCardForUrl(draft.ogpUrl);
    setShowDraftList(false);
    // Delete used draft
    useDraftStore.getState().deleteDraft(draft.id);
  };

  const submitPost = async (finalImages: ImageFile[]) => {
    const imageData = await Promise.all(
      finalImages.map(async (img) => {
        const [buf, dim] = await Promise.all([
          img.file.arrayBuffer(),
          getImageDimensions(img.file),
        ]);
        return {
          data: new Uint8Array(buf),
          mimeType: img.file.type,
          alt: img.alt,
          aspectRatio: dim,
        };
      }),
    );

    createPost.mutate(
      {
        text,
        images: imageData.length > 0 ? imageData : undefined,
        video: video ? { file: video.file, alt: video.alt, aspectRatio: videoAspectRatio } : undefined,
        external: !quoteTo && preview ? {
          uri: preview.external.uri,
          title: preview.external.title,
          description: preview.external.description,
          thumbUrl: preview.external.thumb,
          associatedRefs: preview.associatedRefs.map((r) => ({ uri: r.uri, cid: r.cid })),
        } : undefined,
        replyTo: replyTo
          ? { uri: replyTo.uri, cid: replyTo.cid, root: replyTo.root }
          : undefined,
        quoteTo: quoteTo
          ? { uri: quoteTo.uri, cid: quoteTo.cid }
          : undefined,
        threadgate: !replyTo && !quoteTo ? replyGate : undefined,
        postgate: !replyTo && !quoteTo && disableQuote ? { disableQuote: true } : undefined,
        onVideoProgress: (progress, state) => setVideoProgress({ progress, state }),
        onImageProgress: (current, total) => setImageProgress({ current, total }),
      },
      {
        onSuccess: () => {
          finalImages.forEach((img) => URL.revokeObjectURL(img.preview));
          images.forEach((img) => URL.revokeObjectURL(img.preview));
          if (video) URL.revokeObjectURL(video.preview);
          close();
        },
      },
    );
  };

  const handleSubmit = async () => {
    if (!canPost) return;

    // Apply watermark to images if enabled
    if (wmSettings.enabled && images.length > 0 && handle) {
      const wmImages: ImageFile[] = await Promise.all(
        images.map(async (img) => {
          const wmFile = await compressImageFile(await applyWatermark(img.file, wmSettings, handle));
          return { ...img, file: wmFile, preview: URL.createObjectURL(wmFile) };
        }),
      );

      if (wmSettings.confirmBeforePost) {
        setWatermarkedImages(wmImages);
        setWatermarkedPreviews(wmImages.map((img) => img.preview));
        setShowWatermarkConfirm(true);
        return;
      }

      submitPost(wmImages);
      return;
    }

    submitPost(images);
  };

  const handleWatermarkConfirm = () => {
    setShowWatermarkConfirm(false);
    submitPost(watermarkedImages);
  };

  const handlePostWithoutWatermark = () => {
    // Clean up watermarked previews if confirm modal was open
    watermarkedPreviews.forEach((url) => URL.revokeObjectURL(url));
    setWatermarkedPreviews([]);
    setWatermarkedImages([]);
    setShowWatermarkConfirm(false);
    submitPost(images);
  };

  const handleWatermarkCancel = () => {
    watermarkedPreviews.forEach((url) => URL.revokeObjectURL(url));
    setWatermarkedPreviews([]);
    setWatermarkedImages([]);
    setShowWatermarkConfirm(false);
  };

  const handleModalDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!video) setIsDragging(true);
  }, [video]);

  const handleModalDragLeave = useCallback((e: React.DragEvent) => {
    // Only trigger when leaving the modal container itself
    if (e.currentTarget === e.target) setIsDragging(false);
  }, []);

  const handleModalDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (video || images.length >= MAX_IMAGES) return;
    const files = Array.from(e.dataTransfer.files).filter(
      (f) => IMAGE_ACCEPTED.includes(f.type),
    );
    if (files.length > 0) compressAndAddImages(files);
  }, [video, images.length, compressAndAddImages]);

  if (!isOpen) return null;

  const hasVideo = video !== null;
  const hasImages = images.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 bg-black/40"
      onDragOver={handleModalDragOver}
      onDragLeave={handleModalDragLeave}
      onDrop={handleModalDrop}
    >
      <div className="bg-white dark:bg-bg-dark rounded-card w-full max-w-md mx-4 shadow-xl relative">
        {/* Drag overlay */}
        {isDragging && !video && (
          <div className="absolute inset-0 z-10 bg-primary/10 border-2 border-dashed border-primary rounded-card flex items-center justify-center pointer-events-none">
            <p className="text-primary font-medium text-sm">{t("image.dropHere")}</p>
          </div>
        )}
        {/* Submitting overlay — covers entire modal while createPost is pending */}
        {createPost.isPending && (
          <div className="absolute inset-0 z-20 bg-white/85 dark:bg-bg-dark/85 backdrop-blur-sm rounded-card flex flex-col items-center justify-center gap-3 pointer-events-auto">
            <svg className="animate-spin h-10 w-10 text-primary" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <p className="text-sm font-medium text-text-light dark:text-text-dark">
              {imageProgress && imageProgress.current < imageProgress.total
                ? t("compose.uploadingImage", { current: imageProgress.current + 1, total: imageProgress.total })
                : videoProgress?.state === "uploading"
                  ? `${t("video.uploading")} ${videoProgress.progress}%`
                  : videoProgress?.state === "processing"
                    ? t("video.processing")
                    : imageProgress && imageProgress.current >= imageProgress.total
                      ? t("compose.finalizingPost")
                      : t("compose.posting")}
            </p>
            {imageProgress && imageProgress.total > 0 && (
              <div className="w-48 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${(imageProgress.current / imageProgress.total) * 100}%` }}
                />
              </div>
            )}
          </div>
        )}
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark">
          <div className="flex items-center gap-2">
            <button
              onClick={close}
              disabled={createPost.isPending}
              className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 disabled:opacity-50"
            >
              {t("compose.cancel")}
            </button>
            <button
              onClick={() => setShowDraftList(true)}
              disabled={createPost.isPending}
              className="text-gray-400 hover:text-primary disabled:opacity-50"
              title={t("draft.title")}
            >
              <Icon name="note_alt" size={20} />
            </button>
            {longFormServiceUrl && (
              <button
                onClick={() => openUrl(longFormServiceUrl)}
                disabled={createPost.isPending}
                className="text-gray-400 hover:text-primary disabled:opacity-50"
                title={t("compose.longForm")}
                aria-label={t("compose.longForm")}
              >
                <Icon name="article" size={20} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveDraft}
              disabled={createPost.isPending || (text.trim().length === 0 && images.length === 0)}
              className="px-3 py-1.5 text-sm text-primary border border-primary rounded-btn hover:bg-blue-50 dark:hover:bg-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t("draft.save")}
            </button>
            {wmSettings.enabled && hasImages && handle && (
              <button
                onClick={handlePostWithoutWatermark}
                disabled={!canPost}
                className="px-3 py-1.5 text-sm text-gray-500 border border-border-light dark:border-border-dark rounded-btn hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t("watermark.postWithout")}
              </button>
            )}
            <button
              onClick={handleSubmit}
              disabled={!canPost}
              className="px-4 py-1.5 bg-primary text-white text-sm font-medium rounded-btn hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createPost.isPending ? t("compose.posting") : t("compose.post")}
            </button>
          </div>
        </div>

        {/* Reply indicator */}
        {replyTo && (
          <div className="px-4 pt-3 flex gap-2 items-start">
            <Avatar src={replyTo.author.avatar} size="sm" />
            <div className="min-w-0">
              <p className="text-xs text-gray-500">
                <span className="font-medium text-text-light dark:text-text-dark">
                  {replyTo.author.displayName || replyTo.author.handle}
                </span>{" "}
                {replyTo.author.pronouns && (
                  <span className="text-gray-400 dark:text-gray-500">{replyTo.author.pronouns} </span>
                )}
                {t("post.replyTo")}
              </p>
              <p className="text-xs text-gray-400 truncate">{replyTo.text}</p>
            </div>
          </div>
        )}

        {/* Text input + mention dropdown */}
        <div className="px-4 py-3 relative">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleTextChange}
            onPaste={handlePaste}
            onSelect={handleSelect}
            onKeyDown={handleKeyDown}
            placeholder={replyTo ? t("compose.replyPlaceholder") : quoteTo ? t("compose.quotePlaceholder") : t("compose.placeholder")}
            className="w-full min-h-[120px] resize-none text-sm text-text-light dark:text-text-dark bg-transparent placeholder-gray-400 focus:outline-none"
            autoFocus
          />

          {/* Mention autocomplete dropdown */}
          {showMention && mentionResults && (
            <div className="absolute left-4 right-4 z-10 bg-white dark:bg-bg-dark border border-border-light dark:border-border-dark rounded-lg shadow-lg max-h-[240px] overflow-y-auto">
              {mentionResults.map((actor, i) => (
                <button
                  key={actor.did}
                  onMouseDown={(e) => {
                    e.preventDefault(); // Prevent textarea blur
                    insertMention(actor.handle);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-left transition-colors ${
                    i === mentionIndex
                      ? "bg-blue-50 dark:bg-blue-900/30"
                      : "hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                >
                  <Avatar src={actor.avatar} alt={actor.displayName} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-text-light dark:text-text-dark truncate">
                      {actor.displayName || actor.handle}
                    </p>
                    <p className="text-xs text-gray-500 truncate">@{actor.handle}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quote preview */}
        {quoteTo && (
          <div className="px-4 pb-3">
            <div className="border border-border-light dark:border-border-dark rounded-lg p-3">
              <div className="flex items-center gap-1.5">
                <Avatar src={quoteTo.author.avatar} alt={quoteTo.author.displayName} size="sm" />
                <span className="font-bold text-xs text-text-light dark:text-text-dark truncate">
                  {quoteTo.author.displayName || quoteTo.author.handle}
                </span>
                <span className="text-xs text-gray-500 truncate">
                  @{quoteTo.author.handle}
                </span>
              </div>
              {quoteTo.text && (
                <p className="mt-1 text-xs text-gray-500 line-clamp-3">{quoteTo.text}</p>
              )}
            </div>
          </div>
        )}

        {/* Image upload (hidden when video is attached) */}
        {!hasVideo && (
          <div className="px-4 pb-3">
            <ImageUpload
              images={images}
              onAdd={compressAndAddImages}
              onRemove={handleRemoveImage}
              onUpdateAlt={handleUpdateImageAlt}
              onEdit={handleEditImage}
            />
          </div>
        )}

        {/* Image compression indicator */}
        {isCompressing && (
          <div className="px-4 pb-2 flex items-center gap-2 text-xs text-gray-500">
            <svg className="animate-spin h-3.5 w-3.5 text-primary" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>{t("image.compressing")}</span>
          </div>
        )}

        {/* Video upload (hidden when images are attached) */}
        {!hasImages && (
          <div className="px-4 pb-3">
            <VideoUpload
              video={video}
              onSelect={handleSelectVideo}
              onRemove={handleRemoveVideo}
              onUpdateAlt={handleUpdateVideoAlt}
              disabled={createPost.isPending}
            />
          </div>
        )}

        {/* Video upload / processing progress */}
        {createPost.isPending && videoProgress && (
          <div className="px-4 pb-2">
            {videoProgress.state === "uploading" ? (
              <>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Icon name="videocam" size={14} />
                  <span>{t("video.uploading")}</span>
                  <span>{videoProgress.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${videoProgress.progress}%` }}
                  />
                </div>
              </>
            ) : videoProgress.state === "processing" ? (
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <svg className="animate-spin h-3.5 w-3.5 text-primary" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>{t("video.processing")}</span>
              </div>
            ) : null}
          </div>
        )}

        {/* Link card: manual trigger or preview (hidden when quoting) */}
        {!hasImages && !hasVideo && !quoteTo && (
          <div className="px-4 pb-3">
            {ogpLoading ? (
              <div className="flex items-center gap-2 text-xs text-gray-400 py-2">
                <Icon name="link" size={14} />
                <span>{t("compose.fetchingLink")}</span>
              </div>
            ) : preview ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={dismissPreview}
                  className="absolute top-3 right-1 z-10 w-6 h-6 flex items-center justify-center bg-black/60 text-white rounded-full hover:bg-black/80"
                >
                  <Icon name="close" size={16} />
                </button>
                <LinkCard external={preview.external} hideSubscribe />
              </div>
            ) : detectedUrl ? (
              <button
                onClick={fetchCard}
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                <Icon name="link" size={14} />
                <span>{t("compose.generateLinkCard")}</span>
              </button>
            ) : null}
          </div>
        )}

        {/* Gate settings (new posts only, not replies or quotes) */}
        {!replyTo && !quoteTo && (
          <div className="px-4 pb-2 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Icon name="lock" size={14} className="text-gray-400 flex-shrink-0" />
              <select
                value={replyGate}
                onChange={(e) => setReplyGate(e.target.value as typeof replyGate)}
                className="flex-1 text-xs bg-transparent text-text-light dark:text-text-dark border border-border-light dark:border-border-dark rounded px-2 py-1 focus:outline-none focus:border-primary"
              >
                <option value="everyone">{t("gate.replyAll")}</option>
                <option value="mention">{t("gate.replyMention")}</option>
                <option value="follower">{t("gate.replyFollower")}</option>
                <option value="following">{t("gate.replyFollowing")}</option>
                <option value="nobody">{t("gate.replyNobody")}</option>
              </select>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={disableQuote}
                onChange={(e) => setDisableQuote(e.target.checked)}
                className="accent-primary"
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">{t("gate.disableQuote")}</span>
            </label>
          </div>
        )}

        {/* Footer: character count + error */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-border-light dark:border-border-dark">
          <div>
            {createPost.isError && (
              <p className="text-xs text-red-500">
                {createPost.error instanceof VideoUploadError
                  ? t(`video.error.${createPost.error.i18nKey}`)
                  : t("compose.postFailed")}
                {createPost.error && (
                  <span className="block text-[10px] text-red-400 mt-0.5 break-all">
                    {createPost.error instanceof VideoUploadError
                      ? createPost.error.detail
                      : (createPost.error as Error).message}
                  </span>
                )}
              </p>
            )}
          </div>
          <span
            className={`text-xs ${
              isOverLimit
                ? "text-red-500 font-bold"
                : graphemeCount > MAX_GRAPHEMES * 0.9
                  ? "text-yellow-500"
                  : "text-gray-400"
            }`}
          >
            {graphemeCount}/{MAX_GRAPHEMES}
          </span>
        </div>
      </div>

      {/* Image edit modal */}
      {editingImageId && (() => {
        const editingImage = images.find((img) => img.id === editingImageId);
        if (!editingImage) return null;
        return (
          <ImageEditModal
            file={editingImage.file}
            onApply={handleEditApply}
            onClose={() => setEditingImageId(null)}
          />
        );
      })()}

      {/* Draft list modal */}
      {showDraftList && (
        <DraftListModal
          onLoad={handleLoadDraft}
          onClose={() => setShowDraftList(false)}
        />
      )}

      {/* Watermark confirm modal */}
      {showWatermarkConfirm && (
        <WatermarkConfirmModal
          previewUrls={watermarkedPreviews}
          onConfirm={handleWatermarkConfirm}
          onPostWithoutWatermark={handlePostWithoutWatermark}
          onCancel={handleWatermarkCancel}
        />
      )}

      {/* Draft image quality warning */}
      {showDraftImageWarning && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-bg-dark rounded-card w-full max-w-sm mx-4 shadow-xl">
            <div className="px-4 py-3 border-b border-border-light dark:border-border-dark">
              <h3 className="text-sm font-medium text-text-light dark:text-text-dark">
                {t("draft.imageWarningTitle")}
              </h3>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("draft.imageWarningMessage")}
              </p>
            </div>
            <div className="flex justify-end gap-2 px-4 py-3 border-t border-border-light dark:border-border-dark">
              <button
                onClick={() => setShowDraftImageWarning(false)}
                className="px-4 py-1.5 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {t("compose.cancel")}
              </button>
              <button
                onClick={() => { setShowDraftImageWarning(false); executeSaveDraft(); }}
                className="px-4 py-1.5 bg-primary text-white text-sm font-medium rounded-btn hover:bg-blue-600"
              >
                {t("draft.saveAnyway")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
