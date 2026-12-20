import type { AppBskyFeedDefs, RichText } from "@atproto/api";
import { fetch as tauriFetch } from "@tauri-apps/plugin-http";
import { parseRichText } from "./richtext";
import { extractImagesFromEmbed } from "./embed/gallery";
import { getExternalEmbed } from "./embed/external";

type PostView = AppBskyFeedDefs.PostView;

/**
 * Renders a post as a PNG "card" (author, text, media, link card, quote, date) on a Canvas.
 * Counterpart of the official client's "share a post as an image" (social-app PR #12493),
 * without the sky background and the Instagram Story hand-off.
 */

export interface PostImageOptions {
  dark: boolean;
  locale: string;
  /** Leave media out, e.g. when moderation blurs it in the app. */
  hideMedia?: boolean;
}

const WIDTH = 600;
const SCALE = 2;
const PAD = 28;
const CONTENT_W = WIDTH - PAD * 2;
const FONT = '"Segoe UI", "Yu Gothic UI", "Meiryo", system-ui, "Segoe UI Emoji", sans-serif';

interface Palette {
  bg: string;
  text: string;
  sub: string;
  link: string;
  border: string;
  placeholder: string;
}

const LIGHT: Palette = {
  bg: "#FFFFFF",
  text: "#1A1A1A",
  sub: "#6B7280",
  link: "#0085FF",
  border: "#E4E4E4",
  placeholder: "#E5E7EB",
};

const DARK: Palette = {
  bg: "#1A1A2E",
  text: "#E8E8E8",
  sub: "#9CA3AF",
  link: "#3B9DFF",
  border: "#2E2E42",
  placeholder: "#2E2E42",
};

interface Run {
  text: string;
  color: string;
}

interface Line {
  runs: Run[];
}

async function loadBitmap(url: string | undefined): Promise<ImageBitmap | null> {
  if (!url) return null;
  try {
    // Fetch through the Tauri HTTP plugin so the canvas is not tainted by cross-origin images.
    const res = await tauriFetch(url);
    if (!res.ok) return null;
    return await createImageBitmap(await res.blob());
  } catch {
    return null;
  }
}

function splitGraphemes(text: string): string[] {
  return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), (s) => s.segment);
}

/** Greedy word wrap over coloured runs. Words wider than the line are broken by grapheme. */
function wrapRuns(
  ctx: CanvasRenderingContext2D,
  runs: Run[],
  maxWidth: number,
  maxLines = Infinity,
): Line[] {
  const words = new Intl.Segmenter(undefined, { granularity: "word" });
  const lines: Line[] = [{ runs: [] }];
  let width = 0;
  let truncated = false;

  const push = (text: string, color: string) => {
    const line = lines[lines.length - 1];
    const last = line.runs[line.runs.length - 1];
    if (last && last.color === color) last.text += text;
    else line.runs.push({ text, color });
    width += ctx.measureText(text).width;
  };
  const newLine = (): boolean => {
    if (lines.length >= maxLines) {
      truncated = true;
      return false;
    }
    lines.push({ runs: [] });
    width = 0;
    return true;
  };

  outer: for (const run of runs) {
    const parts = run.text.split("\n");
    for (let p = 0; p < parts.length; p++) {
      if (p > 0 && !newLine()) break outer;
      for (const { segment } of words.segment(parts[p])) {
        const w = ctx.measureText(segment).width;
        if (width + w <= maxWidth) {
          push(segment, run.color);
          continue;
        }
        if (/^\s+$/.test(segment)) {
          // Whitespace at a line break is dropped.
          if (!newLine()) break outer;
          continue;
        }
        if (w <= maxWidth) {
          if (!newLine()) break outer;
          push(segment, run.color);
          continue;
        }
        for (const g of splitGraphemes(segment)) {
          if (width + ctx.measureText(g).width > maxWidth && width > 0) {
            if (!newLine()) break outer;
          }
          push(g, run.color);
        }
      }
    }
  }

  if (truncated) {
    const line = lines[lines.length - 1];
    const last = line.runs[line.runs.length - 1];
    if (last) last.text = last.text.replace(/\s+$/, "") + "…";
    else line.runs.push({ text: "…", color: runs[0]?.color ?? "#000" });
  }
  return lines;
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Draws `bmp` to fill the box, cropping the overflow (CSS object-fit: cover). */
function drawCover(
  ctx: CanvasRenderingContext2D,
  bmp: ImageBitmap | null,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  placeholder: string,
) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, radius);
  ctx.clip();
  ctx.fillStyle = placeholder;
  ctx.fillRect(x, y, w, h);
  if (bmp) {
    const scale = Math.max(w / bmp.width, h / bmp.height);
    const sw = w / scale;
    const sh = h / scale;
    ctx.drawImage(bmp, (bmp.width - sw) / 2, (bmp.height - sh) / 2, sw, sh, x, y, w, h);
  }
  ctx.restore();
}

function ellipsize(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  const graphemes = splitGraphemes(text);
  while (graphemes.length > 0 && ctx.measureText(graphemes.join("") + "…").width > maxWidth) {
    graphemes.pop();
  }
  return graphemes.join("") + "…";
}

interface QuoteInfo {
  author: { handle: string; displayName?: string; avatar?: string };
  text: string;
}

function getQuote(post: PostView): QuoteInfo | null {
  const embed = post.embed as { $type?: string; record?: unknown } | undefined;
  if (!embed) return null;
  let record: unknown = null;
  if (embed.$type === "app.bsky.embed.record#view") record = embed.record;
  else if (embed.$type === "app.bsky.embed.recordWithMedia#view") {
    record = (embed.record as { record?: unknown } | undefined)?.record;
  }
  const view = record as
    | { $type?: string; author?: QuoteInfo["author"]; value?: { text?: string } }
    | null
    | undefined;
  if (!view || view.$type !== "app.bsky.embed.record#viewRecord" || !view.author) return null;
  return { author: view.author, text: view.value?.text ?? "" };
}

function getVideoThumbnail(post: PostView): { thumbnail?: string; aspectRatio?: { width: number; height: number } } | null {
  type VideoView = { $type?: string; thumbnail?: string; aspectRatio?: { width: number; height: number } };
  const embed = post.embed as (VideoView & { media?: VideoView }) | undefined;
  if (!embed) return null;
  if (embed.$type === "app.bsky.embed.video#view") return embed;
  if (embed.$type === "app.bsky.embed.recordWithMedia#view" && embed.media?.$type === "app.bsky.embed.video#view") {
    return embed.media;
  }
  return null;
}

export async function renderPostImage(post: PostView, opts: PostImageOptions): Promise<Blob> {
  const c = opts.dark ? DARK : LIGHT;
  const record = post.record as { text?: string; facets?: RichText["facets"]; createdAt?: string };

  const images = opts.hideMedia ? [] : extractImagesFromEmbed(post.embed);
  const video = opts.hideMedia ? null : getVideoThumbnail(post);
  const external = getExternalEmbed(post);
  const quote = getQuote(post);
  const shownImages = images.slice(0, 4);

  // Load every bitmap up front; drawing itself is synchronous.
  const [avatar, videoThumb, externalThumb, quoteAvatar, ...imageBitmaps] = await Promise.all([
    loadBitmap(post.author.avatar),
    loadBitmap(video?.thumbnail),
    loadBitmap(opts.hideMedia ? undefined : external?.thumb),
    loadBitmap(quote?.author.avatar),
    ...shownImages.map((img) => loadBitmap(img.thumb)),
  ]);

  /**
   * Lays the card out top to bottom and returns its height. With `draw` false nothing is
   * painted, so the same code measures the canvas height first.
   */
  const paint = (ctx: CanvasRenderingContext2D, draw: boolean): number => {
    ctx.textBaseline = "top";
    let y = PAD;

    // Author
    const AV = 48;
    if (draw) {
      drawCover(ctx, avatar, PAD, y, AV, AV, AV / 2, c.placeholder);
      const nameX = PAD + AV + 12;
      const nameW = WIDTH - PAD - nameX;
      ctx.font = `600 17px ${FONT}`;
      ctx.fillStyle = c.text;
      ctx.fillText(ellipsize(ctx, post.author.displayName || post.author.handle, nameW), nameX, y + 4);
      ctx.font = `14px ${FONT}`;
      ctx.fillStyle = c.sub;
      ctx.fillText(ellipsize(ctx, `@${post.author.handle}`, nameW), nameX, y + 27);
    }
    y += AV + 16;

    // Text
    const text = record.text ?? "";
    if (text) {
      const LH = 27;
      ctx.font = `18px ${FONT}`;
      const runs = parseRichText(text, record.facets).map((seg) => ({
        text: seg.text,
        color: seg.link || seg.mention || seg.tag ? c.link : c.text,
      }));
      for (const line of wrapRuns(ctx, runs, CONTENT_W)) {
        if (draw) {
          let x = PAD;
          for (const run of line.runs) {
            ctx.fillStyle = run.color;
            ctx.fillText(run.text, x, y + 3);
            x += ctx.measureText(run.text).width;
          }
        }
        y += LH;
      }
      y += 12;
    }

    // Images
    const GAP = 4;
    if (shownImages.length === 1) {
      const ar = shownImages[0].aspectRatio;
      const ratio = ar && ar.width > 0 && ar.height > 0 ? ar.height / ar.width : 0.75;
      const h = Math.round(Math.min(CONTENT_W * ratio, 640));
      if (draw) drawCover(ctx, imageBitmaps[0], PAD, y, CONTENT_W, h, 12, c.placeholder);
      y += h + 12;
    } else if (shownImages.length > 1) {
      const cellW = (CONTENT_W - GAP) / 2;
      const cellH = shownImages.length === 2 ? 300 : 180;
      shownImages.forEach((_img, i) => {
        // With three images the last one spans the full width.
        const wide = shownImages.length === 3 && i === 2;
        const x = PAD + (wide ? 0 : (i % 2) * (cellW + GAP));
        const cy = y + Math.floor(i / 2) * (cellH + GAP);
        const w = wide ? CONTENT_W : cellW;
        if (!draw) return;
        drawCover(ctx, imageBitmaps[i], x, cy, w, cellH, 10, c.placeholder);
        if (i === 3 && images.length > 4) {
          ctx.save();
          roundRectPath(ctx, x, cy, w, cellH, 10);
          ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
          ctx.fill();
          ctx.font = `600 28px ${FONT}`;
          ctx.fillStyle = "#FFFFFF";
          ctx.textAlign = "center";
          ctx.fillText(`+${images.length - 4}`, x + w / 2, cy + cellH / 2 - 16);
          ctx.restore();
        }
      });
      const rows = Math.ceil(shownImages.length / 2);
      y += rows * cellH + (rows - 1) * GAP + 12;
    }

    // Video thumbnail with a play mark
    if (video) {
      const ar = video.aspectRatio;
      const ratio = ar && ar.width > 0 && ar.height > 0 ? ar.height / ar.width : 9 / 16;
      const h = Math.round(Math.min(CONTENT_W * ratio, 640));
      if (draw) {
        drawCover(ctx, videoThumb, PAD, y, CONTENT_W, h, 12, c.placeholder);
        const cx = PAD + CONTENT_W / 2;
        const cy = y + h / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 30, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - 9, cy - 14);
        ctx.lineTo(cx + 15, cy);
        ctx.lineTo(cx - 9, cy + 14);
        ctx.closePath();
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
      }
      y += h + 12;
    }

    // Link card
    if (external) {
      const top = y;
      const INNER = 14;
      let cy = top;
      const thumbH = externalThumb ? Math.round(CONTENT_W * 0.5) : 0;
      cy += thumbH + INNER;
      ctx.font = `600 15px ${FONT}`;
      const titleLines = external.title
        ? wrapRuns(ctx, [{ text: external.title, color: c.text }], CONTENT_W - INNER * 2, 2)
        : [];
      const titleY = cy;
      cy += titleLines.length * 21;
      let host = "";
      try {
        host = new URL(external.uri).hostname;
      } catch {
        host = external.uri;
      }
      const hostY = cy + (titleLines.length > 0 ? 2 : 0);
      cy = hostY + 18 + INNER;
      if (draw) {
        ctx.save();
        roundRectPath(ctx, PAD, top, CONTENT_W, cy - top, 12);
        ctx.clip();
        if (externalThumb) drawCover(ctx, externalThumb, PAD, top, CONTENT_W, thumbH, 0, c.placeholder);
        ctx.restore();
        ctx.font = `600 15px ${FONT}`;
        ctx.fillStyle = c.text;
        titleLines.forEach((line, i) => {
          ctx.fillText(line.runs.map((r) => r.text).join(""), PAD + INNER, titleY + i * 21 + 2);
        });
        ctx.font = `13px ${FONT}`;
        ctx.fillStyle = c.sub;
        ctx.fillText(ellipsize(ctx, host, CONTENT_W - INNER * 2), PAD + INNER, hostY + 2);
        roundRectPath(ctx, PAD + 0.5, top + 0.5, CONTENT_W - 1, cy - top - 1, 12);
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      y = cy + 12;
    }

    // Quoted post
    if (quote) {
      const top = y;
      const INNER = 14;
      const QAV = 20;
      let cy = top + INNER;
      const headY = cy;
      cy += QAV + 8;
      ctx.font = `15px ${FONT}`;
      const quoteLines = quote.text
        ? wrapRuns(ctx, [{ text: quote.text, color: c.text }], CONTENT_W - INNER * 2, 6)
        : [];
      const textY = cy;
      cy += quoteLines.length * 22;
      cy += quoteLines.length > 0 ? INNER : INNER - 8;
      if (draw) {
        drawCover(ctx, quoteAvatar, PAD + INNER, headY, QAV, QAV, QAV / 2, c.placeholder);
        const nameX = PAD + INNER + QAV + 8;
        const maxW = PAD + CONTENT_W - INNER - nameX;
        ctx.font = `600 14px ${FONT}`;
        ctx.fillStyle = c.text;
        const name = ellipsize(ctx, quote.author.displayName || quote.author.handle, maxW * 0.6);
        ctx.fillText(name, nameX, headY + 1);
        const nameW = ctx.measureText(name).width;
        ctx.font = `13px ${FONT}`;
        ctx.fillStyle = c.sub;
        ctx.fillText(ellipsize(ctx, `@${quote.author.handle}`, maxW - nameW - 6), nameX + nameW + 6, headY + 2);
        ctx.font = `15px ${FONT}`;
        ctx.fillStyle = c.text;
        quoteLines.forEach((line, i) => {
          ctx.fillText(line.runs.map((r) => r.text).join(""), PAD + INNER, textY + i * 22 + 2);
        });
        roundRectPath(ctx, PAD + 0.5, top + 0.5, CONTENT_W - 1, cy - top - 1, 12);
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      y = cy + 12;
    }

    // Footer: date on the left, origin on the right
    y += 4;
    if (draw) {
      ctx.font = `13px ${FONT}`;
      ctx.fillStyle = c.sub;
      const created = new Date(record.createdAt ?? post.indexedAt);
      if (!Number.isNaN(created.getTime())) {
        const label = new Intl.DateTimeFormat(opts.locale, { dateStyle: "medium", timeStyle: "short" }).format(created);
        ctx.fillText(label, PAD, y);
      }
      ctx.textAlign = "right";
      ctx.fillText("Bluesky", WIDTH - PAD, y);
      ctx.textAlign = "left";
    }
    y += 18 + PAD;

    return y;
  };

  const measure = document.createElement("canvas").getContext("2d");
  if (!measure) throw new Error("Canvas not supported");
  const height = Math.ceil(paint(measure, false));

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * SCALE;
  canvas.height = height * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = c.bg;
  ctx.fillRect(0, 0, WIDTH, height);
  paint(ctx, true);

  for (const bmp of [avatar, videoThumb, externalThumb, quoteAvatar, ...imageBitmaps]) bmp?.close();

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Failed to encode PNG"))), "image/png");
  });
}
