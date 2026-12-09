# NiceTab · Personal Edition

[中文](./README-zh.md) | English

My personal tab manager for everyday browsing and work, with Vivaldi on macOS as the main environment.

This repository is my customized version of NiceTab. Development follows my own workflow: save tabs quickly, find them again, and keep the interface compact and responsive.

## What I use it for

- Save open tabs into categories and groups, then restore them when needed.
- Keep a pinned NiceTab admin page as the starting point for browsing.
- Switch to or close open tabs from the toolbar popup.
- Search saved tabs, remove duplicates, and recover deleted items from the recycle bin.
- Import and export tab collections, with optional Gist or WebDAV sync.

## Changes in this version

- **Compact lists:** consistent spacing, aligned close buttons, and a monochrome extension mark.
- **Title aliases:** URL-based rules change display titles without rewriting saved titles, copied links, or exports. Search includes original titles, aliases, and URLs.
- **Short-title path hints:** titles up to 32 characters can show a smaller, muted path on the same line: `Title · path`. Available in the admin main list and toolbar popup, with a settings toggle.
- **Command page:** a copyable `command.html?action=sendAllTabs` link for saving tabs from browser commands. The command page closes after successful execution.
- **Lighter page injection:** the automatic content script avoids loading React up front; page overlays load on demand in supported HTML documents.
- **Settings handling:** UI updates and persistence are separated to prevent storage feedback loops.

## Build and install

Use Node.js 18.20 or newer and pnpm, as declared in the project configuration.

```sh
pnpm install
pnpm compile
pnpm build
pnpm pack:crx
```

The unpacked Chromium extension is generated in `.output/chrome-mv3`. To load it in Vivaldi, open `vivaldi://extensions`, enable Developer mode, choose **Load unpacked**, and select that directory. After rebuilding, reload the extension there.

The packaged extension is written to `release/nice-tab-<version>.crx`. Packaging requires a local Chromium-based browser; set `CHROME_PATH` if it is not detected automatically. The signing key is kept in `keys/nicetab.pem` by default. Keep that key private and reuse it to retain the packaged extension's identity.

Build from this repository to get these customizations. Upstream store releases are maintained separately.

## Everyday use

1. Open the admin page from the extension popup and keep it pinned.
2. Save a set of tabs before switching tasks; use categories and groups to organize them.
3. Configure display names and path hints under **Settings → Title aliases**.
4. Use the admin menu to copy the command-page link when setting up a browser command. Use the generated link rather than hard-coding an extension ID.
5. Configure remote sync only if needed. Merge-push combines local and remote data; it does not propagate deletions by comparing the two sides.

For detailed operations, see the [user guide](./GUIDE.md). Some guide screenshots and descriptions come from upstream and may differ from this branch. Repository-specific development and UI conventions are in [AGENTS.md](./AGENTS.md).

## Project origin

Based on [web-dahuyou/NiceTab](https://github.com/web-dahuyou/NiceTab), with thanks to its original author and contributors. This repository maintains my own changes on top of that work and is not the upstream release channel.

The project retains its [GNU GPL v3 license](./LICENSE).
