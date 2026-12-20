[日本語](README.ja.md)

# 🌸 Kazahana

**A lightweight Bluesky desktop client**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=github)](https://github.com/sponsors/osprey74)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?logo=ko-fi)](https://ko-fi.com/osprey74)

---

> [!IMPORTANT]
> **macOS users**: Kazahana for macOS is available on the [Mac App Store](https://apps.apple.com/us/app/kazahana/id6761288069) as a native Mac Catalyst app built from the [kazahana-ios](https://github.com/osprey74/kazahana-ios) codebase. This Tauri-based build is now **Windows-only**; the macOS DMG distribution was discontinued on 2026-06-12. See [macOS Migration](#macos-migration) below for details.

## Overview

Kazahana is a lightweight desktop client for [Bluesky](https://bsky.app/).
Built with Tauri v2, it leverages the OS-native WebView for a low-memory, smooth experience.

## Philosophy

Kazahana is designed as a **lightweight, always-running companion app** — not a full-featured standalone replacement for the official Bluesky web client.

- **Daily essentials in Kazahana** — Timeline browsing, posting, notifications, search, DMs, and other frequently used operations are optimized for a smooth desktop experience.
- **Configuration via Bluesky web** — Account management, block/mute list management, list creation, feed generator setup, and other infrequent administrative tasks are left to [bsky.app](https://bsky.app/). Settings made on the web are automatically reflected in Kazahana through the AT Protocol's server-side sync.

## Features

- 🪶 **Lightweight** — Tauri v2 with no bundled Chromium, dramatically reducing memory usage
- 🖥️ **Windows-first** — Primary focus is Windows. macOS users are encouraged to use the native [Mac App Store version](https://apps.apple.com/us/app/kazahana/id6761288069)
- ⚡ **Fast** — Native app startup speed and responsiveness
- 🔓 **Open Source** — Freely available under the MIT License

### Implemented

- [x] Timeline with auto-refresh (configurable interval)
- [x] Reading position marker
- [x] Post / Reply
- [x] Like / Repost
- [x] Image attachments (up to 10, with ALT text — auto-promotes to `app.bsky.embed.gallery`)
- [x] Image lightbox with keyboard navigation
- [x] Horizontal-scrolling carousel for 5+ image posts (compatible with official v1.123, with image count badge)
- [x] Link card (OGP preview)
- [x] Thread view
- [x] OP thread numbering badge (shows a post's position within the author's contiguous self-thread, e.g. 2/3 — compatible with official v1.130)
- [x] Notifications (like, repost, follow, mention, reply, quote, like-via-repost, repost-via-repost)
- [x] User profile / Follow / Unfollow / Likes / Media tabs / Pinned post / "Follows you" badge / Profile links / Pronouns / Open profile on Bluesky web
- [x] Search (posts & users)
- [x] Dark / Light / System theme
- [x] i18n (Japanese / English)
- [x] Content moderation (label-based filtering, blur, settings)
- [x] Custom feeds & list feeds (tab selector)
- [x] Threadgate & postgate (reply / quote restrictions)
- [x] Video attachments (upload, HLS playback, volume setting — up to 300MB / 10 minutes, compatible with official v1.123)
- [x] Desktop notifications (with reason breakdown: like/repost/reply/mention/follow/quote/like-via-repost/repost-via-repost)
- [x] Auto-start on OS boot (optional)
- [x] Bookmarks
- [x] Quote post (quote list sortable by Top / Latest)
- [x] Save or copy a post as an image
- [x] Direct messages (with recipient history for quick compose, conversation search)
- [x] Bookmarklet & custom URI protocol (`kazahana://compose`) for quick sharing from browser
- [x] Window size & position persistence (save on exit, restore on launch)
- [x] System tray: left-click to restore, right-click menu (Open Window / Minimize / Exit)
- [x] Configurable close button behavior (exit or minimize to tray)
- [x] Image drag & drop onto compose modal (official-compatible auto-compression up to 2MB / 4000px, with 1MB fallback for legacy PDSes)
- [x] Clipboard image paste (screenshot paste with JPEG compression)
- [x] Image editor (90° rotation, crop with free/original/square aspect ratio)
- [x] Translate button in post menu (Google Translate integration)
- [x] Notification action buttons (reply, repost, like directly from notifications)
- [x] Color-coded notification icons (red heart for likes, green for reposts)
- [x] Feed/list quick-jump menu in header
- [x] Image display mode setting (in-app lightbox or external browser)
- [x] Sticky feed tab header on scroll
- [x] Auto-mention when composing from profile page (N key or FAB button)
- [x] Non-pinned feed display & feed visibility settings (show all / visible only in quick-jump)
- [x] Repost notification subject resolution (show original post for repost-via likes)
- [x] Profile post search (search posts by specific user)
- [x] Drag & drop feed/list reordering in settings
- [x] Chat message reactions (emoji stamps with quick picker)
- [x] Notification image thumbnails (square-cropped previews in notification list)
- [x] AI-generated ALT text for images (Claude API integration, configurable in settings)
- [x] ALT text display on post cards (truncated to 128 chars, full text in lightbox)
- [x] Language sync from Bluesky (detect language from user's posts, fallback to device locale)
- [x] Post drafts (save up to 20 drafts with text and image thumbnails)
- [x] Bot automation label badge (robot icon for self-labeled bot accounts)
- [x] Bluesky verification badges (verified accounts and trusted verifiers — checkmark / premium icon next to display names, plus `verified` / `unverified` notification handling)
- [x] Notification grouping (batch same-type actions, multi-avatar display)
- [x] Bulk save images & videos from posts
- [x] Show original image size from post menu (PDS-stored bytes, dimensions, MIME type — verifies the raw blob before cdn.bsky.app re-encoding)
- [x] Multi-account support (add, switch, remove accounts with per-account feed/search settings)
- [x] Image watermark (copyright / no-AI-training text overlay with 8 placement modes including random and tiling; opacity, font size, text color settings; localized stamp text; live preview)
- [x] Timeline scroll position restoration on back navigation (saved per browser history entry, so forward/back gestures land on the previously-visible post)
- [x] Post viewing history (settings page lists post details you've opened, up to 200 entries per account, with batch delete and clear-all)
- [x] Long-form post service handoff ([standard.site](https://standard.site)-compatible: configure a service URL in settings to add a "Write long-form" button to the composer that opens that page in your browser)
- [x] Custom PDS login (sign in with accounts hosted on a self-run PDS — the handle is automatically resolved to the correct PDS endpoint via DNS / well-known and DID document)
- [x] Cross-PDS direct messages (DM works for accounts hosted on PDSes outside `bsky.network`, with `getServiceAuth`-based audience resolution routed through `api.bsky.chat`)
- [x] Group chat (up to 50 members; invite-link based joining; request-based join with owner approval; member add/remove, lock, leave operations; group invite privacy settings — `chat.bsky.group.*` 17 endpoints + `chat.bsky.embed.joinLink` support, compatible with official v1.124; sender name and avatar shown beside message bubbles)
- [x] [Standard Site](https://standard.site) extended link card (publication date, reading time, source publication with theme accent color, author byline, "View publication" action — receive and send, including in-composer preview with `associatedRefs` embedding)
- [x] BSAF (Bluesky Structured Alert Feed) compatible client

### BSAF Support

Kazahana supports the [BSAF protocol](https://github.com/osprey74/bsaf-protocol), enabling structured filtering of alert bot posts (e.g., earthquake/tsunami alerts from JMA bots).

> **How to Register a BSAF Bot**: [Registration Guide (English)](https://osprey74.github.io/kazahana/en/guide/bsaf-bot-registration.html) | [登録ガイド（日本語）](https://osprey74.github.io/kazahana/ja/guide/bsaf-bot-registration.html)

- **Register BSAF-compatible bots** via URL or local JSON file in Settings
- **Per-bot filter settings** — choose which categories, severity levels, and regions to display
- **AND-based filtering** — all filter conditions must match for a post to appear (e.g., if you set type to "earthquake" and region to "Hokkaido", only Hokkaido earthquake posts are shown)
- **Filters apply to Home Timeline and Custom Feeds only** — bot profile pages always show all posts unfiltered, so you can check the full history of alerts regardless of your filter settings
- **Severity-colored border** — BSAF posts display a left border colored by severity level (e.g., red for strong earthquakes, yellow for warnings)
- **BSAF tag display** — structured tags (type, value, target, source, etc.) are shown below the post body
- **Duplicate detection** — when multiple bots report the same event, duplicates are automatically collapsed
- **Auto-update** — bot definitions are checked for updates on each app launch

## macOS Migration

Starting from 2026-06, the macOS version of Kazahana is delivered via the **Mac App Store** as a native Mac Catalyst app built from the [kazahana-ios](https://github.com/osprey74/kazahana-ios) codebase.

- **Download**: [Kazahana on the Mac App Store](https://apps.apple.com/us/app/kazahana/id6761288069)
- **Why the change**: Native Mac Catalyst delivers Apple Silicon optimization, automatic updates via the App Store, integrated supporter badge (StoreKit IAP), and continuous feature parity with the iOS version.
- **Tauri-based macOS build retirement**:
  - **2026-06-12**: Tauri-based macOS builds were removed from GitHub Actions and release assets. macOS DMG is no longer shipped with subsequent releases.
  - Existing Tauri-based macOS users are asked to migrate to the Mac App Store version (a separate data-migration flow for drafts, settings, etc. is planned).
- **Data migration**: An export/import workflow will be provided so that drafts, settings, BSAF bot registrations, and reading-position markers can be carried over from the Tauri-based version to the Mac App Store version. (Login accounts require re-authentication.)
- **Windows is unaffected**: This repository continues as the home of the Tauri-based Windows build.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Tauri v2](https://v2.tauri.app/) | Desktop app framework |
| [React](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Vite](https://vite.dev/) | Build tool |
| [TailwindCSS](https://tailwindcss.com/) | Styling |
| [@atproto/api](https://www.npmjs.com/package/@atproto/api) | Official Bluesky SDK |

## Development

### Prerequisites

- [Rust](https://www.rust-lang.org/tools/install)
- [Node.js](https://nodejs.org/) (LTS)
- [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) (Windows)

See [Tauri v2 Prerequisites](https://v2.tauri.app/start/prerequisites/) for details.

### Setup

```bash
# Clone the repository
git clone https://github.com/osprey74/kazahana.git
cd kazahana

# Install dependencies
npm install

# Start the dev server
npm run tauri dev
```

### Build

```bash
# Production build
npm run tauri build
```

## License

[MIT License](LICENSE)

## Support

If you enjoy Kazahana, please consider supporting its development ☕

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=github)](https://github.com/sponsors/osprey74)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?logo=ko-fi)](https://ko-fi.com/osprey74)
