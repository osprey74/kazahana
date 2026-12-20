import { useRef, useCallback, useState, type DragEvent } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "../common/Icon";

interface VideoFile {
  file: File;
  preview: string;
  alt: string;
}

interface VideoUploadProps {
  video: VideoFile | null;
  onSelect: (file: File) => void;
  onRemove: () => void;
  onUpdateAlt: (alt: string) => void;
  disabled?: boolean;
}

// 300MB client guard. social-app v1.123 (PR #10497/#10683) accepts uploads up to 300MB
// even though lexicon app.bsky.embed.video.video.maxSize is still 100MB — the bsky video
// service transcodes oversize uploads down to fit the lexicon limit.
const MAX_SIZE = 300 * 1024 * 1024;
// 10 minutes, the official client's limit (VIDEO_MAX_DURATION_MS in social-app).
const MAX_DURATION_SEC = 10 * 60;
const ACCEPTED_MIMES = ["video/mp4", "video/webm", "video/mpeg", "video/quicktime"];
const ACCEPTED_EXTS = [".mp4", ".webm", ".mpeg", ".mov"];
const ACCEPT_ATTR = [...ACCEPTED_MIMES, ...ACCEPTED_EXTS].join(",");

function isAcceptedVideo(file: File): boolean {
  if (ACCEPTED_MIMES.includes(file.type)) return true;
  // Fallback: check file extension (file.type can be empty for .mov on some platforms)
  const ext = file.name.toLowerCase().match(/\.[^.]+$/)?.[0];
  return ext ? ACCEPTED_EXTS.includes(ext) : false;
}

/**
 * Reads the duration from the file's metadata. Resolves null when the WebView cannot
 * decode the container (some .mov / .mpeg files) — the server then decides.
 */
function readVideoDuration(file: File): Promise<number | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const el = document.createElement("video");
    const finish = (value: number | null) => {
      URL.revokeObjectURL(url);
      resolve(value);
    };
    el.preload = "metadata";
    el.onloadedmetadata = () => finish(Number.isFinite(el.duration) ? el.duration : null);
    el.onerror = () => finish(null);
    el.src = url;
  });
}

export function VideoUpload({ video, onSelect, onRemove, onUpdateAlt, disabled }: VideoUploadProps) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      if (!isAcceptedVideo(file)) return;
      if (file.size > MAX_SIZE) {
        setError(t("video.error.tooLarge"));
        return;
      }
      const duration = await readVideoDuration(file);
      if (duration !== null && duration > MAX_DURATION_SEC) {
        setError(t("video.error.tooLong"));
        return;
      }
      setError(null);
      onSelect(file);
    },
    [onSelect, t],
  );

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
  };

  if (video) {
    return (
      <div className="flex flex-col gap-1">
        <div className="relative group">
          <video
            src={video.preview}
            className="w-full max-h-48 rounded object-contain bg-black"
            muted
          />
          <button
            onClick={onRemove}
            className="absolute top-1 right-1 w-6 h-6 bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Icon name="close" size={16} />
          </button>
          <div className="absolute bottom-1 left-1 flex items-center gap-1 px-1.5 py-0.5 bg-black/60 text-white text-[10px] rounded">
            <Icon name="videocam" size={12} />
            <span>{(video.file.size / (1024 * 1024)).toFixed(1)}MB</span>
          </div>
        </div>
        <input
          type="text"
          value={video.alt}
          onChange={(e) => onUpdateAlt(e.target.value)}
          placeholder={t("video.altPlaceholder")}
          className="w-full text-[11px] px-1.5 py-1 rounded border border-border-light dark:border-border-dark bg-transparent text-text-light dark:text-text-dark placeholder-gray-400 focus:outline-none focus:border-primary"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => !disabled && inputRef.current?.click()}
        className={`border-2 border-dashed border-border-light rounded-btn p-3 text-center text-xs text-gray-400 transition-colors ${
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-primary hover:text-primary"
        }`}
      >
        <Icon name="videocam" size={16} className="inline-block mr-1 align-text-bottom" />
        {t("video.addVideo")}
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT_ATTR}
          className="hidden"
          disabled={disabled}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />
      </div>
      {error && <p role="alert" className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export type { VideoFile };
