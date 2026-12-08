# Theme and icon rules

- Keep the NiceTab mark monochrome. Use the dark mark on light surfaces.
- Use the light mark on dark surfaces. Do not CSS-invert raster icons.
- Use `BrandMark` for extension UI branding. Its paths must use `currentColor`.
- Keep website favicons unchanged. Only NiceTab extension pages use themed favicons.
- Keep the `nicetab-theme-favicon` link in React extension pages.
- Keep privacy as static HTML with light and dark media-query favicon links.
- Chromium action icons follow the effective app theme. Firefox uses manifest `theme_icons`.
- Do not add theme handling to content scripts or remote pages.

# Popup layout rules

- Short-title path hints share one setting and appear only in the toolbar popup menu and the admin main saved-tab list, never the right-side opened-tab list.
- Separate titles and path hints with a middle dot (·), using tertiary text color for the hint and separator.
- Preserve the original title font size inherited from each list; only the URL hint and separator use the smaller 12px size.
- Keep titles and path hints on one line, with smaller secondary path text and equal item heights whether hints are shown or hidden.
- Omit hosts from hints, abbreviate long paths, and preserve fixed action columns.
- Never guess page functionality or load page content to produce path hints.

- Keep the tab list's left and right outer insets equal, with or without overflow.
- Align row close icons and group actions with the top-right expand icon on the same vertical axis.
- Use fixed favicon and action columns; truncate long titles instead of moving the close icons.
- Hover and selected backgrounds must preserve the same row bounds and insets.
- Scrollbars are optional. Do not reserve one-sided scrollbar space or shift content when overflow changes.
- When hiding scrollbars, preserve native scrolling; do not replace it with JavaScript wheel handlers.
- Verify symmetric margins and icon alignment together with short and overflowing lists, long titles, groups, and different popup widths.

# Memory rules

- Keep the idle NiceTab home page below the 80 MB target.
- Do not preload React or UI libraries in every content script.
- Mount hidden panels only when opened. Unmount them after closing.
- Keep `tagList` as the only full persisted tab model in page state.
- Tree and drag nodes may store IDs and scalar metadata only.
- Bound every cache. Define its limit and expiry.
- Long lists must keep DOM near the visible rows only.
- New always-on code must document its memory cost.

# Build rules

- After finishing code changes, run `pnpm build && pnpm pack:crx`.
- Do not run `pnpm dev`.
- Do not change the version unless explicitly asked.

# Settings and event rules

- Initialization, reads, and storage watchers must not write back to observed storage.
- Separate applying UI state from persistence. Each user change has one save entry point.
- Normalize browser locales and external settings through the shared language normalizer.
- Skip persistence when the normalized value equals the stored value.
- Test new listener chains for feedback loops, including unsupported locales and multiple pages.

# Content script document safety

- Only load React page overlays in supported `text/html` documents. Skip XML, SVG,
  XHTML and other non-HTML documents before importing any UI dependency.
- Keep the automatic content script free of React/ReactDOM and UI libraries.
  WXT IIFE builds can eagerly evaluate inlined dynamic imports; use the separate
  `content-ui` ES module and verify the production bundles after loader changes.
- Catch overlay import/mount failures, clear failed in-flight state, and prevent
  mounting after content-script invalidation. Never patch the host document APIs.
- Regression-check non-HTML documents and idle HTML pages for zero UI imports,
  plus on-demand loading, failure handling and invalidation during loading.

- Await overlay component readiness after asynchronous settings initialization before
  delivering its first action; clean up partially mounted UI on failure.
