# CodeFrame — Live Learning & Build Log (`LOG.md`)

> **How this log works:** We only put the **current round** we are actively working on here (plus the rounds we've already finished). As soon as you finish and test a round, we tick the checkboxes `[x]`, write a 1-line summary of what you learned, and add the next round below!

---

## 📍 Current Bookmark (Where We Are Right Now)

- **Current Task:** Task 6 — Next.js Backend API, Local File Save & Mock AI (`apps/web`)
- **Current Round:** **Task 6 — Round 2** (Waiting on **Your Turn**: finish `saveSnippet()` inside `apps/web/lib/storage-adapter.ts` to write `.data/snippets.json`)
- **Active Files:** `apps/web/lib/storage-adapter.ts`
- **Status:** Round 1 passed live on `http://localhost:3000/api/health` (`GET /api/health` logged in `web#dev` and returned JSON with `new Date().toISOString()`)! "I Show" for Round 2 (`StorageAdapter` interface + `LocalJsonStorageAdapter.readSnippetsFile` & `listSnippets`) is ready.

---

## ✅ Completed Rounds

### ✅ Task 1 — Round 1: Monorepo & Shared Data Types (`packages/shared`)

- [x] Explored Turborepo (`create-turbo`) and ran `pnpm dev` to see how a monorepo runs multiple apps
- [x] Updated `.gitignore` to ignore extension builds (`.wxt`, `.output`) and local data (`.data`)
- [x] Created `packages/shared` (`@codeframe/shared`) with our 4 shared TypeScript interfaces (`ExtractCodeRequest`, `SnippetDTO`, `ExtractCodeResponse`, `GetSnippetsResponse`)
- [x] Added plain-English comments above each interface explaining whether the Extension, Next.js, or Both use it
- [x] Verified `pnpm check-types` passes with zero errors
- **💡 What you learned:** Turborepo is a **monorepo build system / task runner** (not an app framework), and `packages/shared` lets our Extension and Next.js backend share the exact same TypeScript data blueprints from one single file.

---

### ✅ Task 2 — Round 0: Exploring WXT & the 3 Extension Consoles (`apps/extension`)

- [x] Created the WXT React + TypeScript starter inside `apps/extension`
- [x] Fixed the nested hidden `.git` folder issue so GitHub Desktop tracks `apps/extension` files normally
- [x] Ran the starter extension in Chrome and located the Background Service Worker Console
- **💡 What you learned:** A Chrome Extension runs in **3 separate worlds** (each with its own Console):
  1. **`popup`** = Toolbar mini-UI (closes when you click away)
  2. **`content`** = Runs inside a single webpage tab (reads/edits that page & draws our YouTube sidebar)
  3. **`background`** = Invisible behind-the-scenes worker (handles browser-level jobs & safe API calls to Next.js)

---

### ✅ Task 2 — Round 1: Extension Toolkit Setup & First Popup Console Logs

- [x] **Setup (AI):** Renamed package to `"extension"`, installed Tailwind CSS + icons (`lucide-react`) + `@codeframe/shared`, and added YouTube & `localhost:3000` permissions in `wxt.config.ts`
- [x] **I Show (AI):** Added the first `console.log` inside `entrypoints/popup/App.tsx` that prints when the popup opens
- [x] **You Do (You):** Created `const appName = "CodeFrame"` inside `App.tsx` and logged it inside `handleTestClick`
- [x] **We Test:** Opened the Popup Console in Chrome, clicked **"Test Popup Log"**, and watched `CodeFrame` print live (`App.tsx:15`)!
- **💡 What you learned:** How `postcss.config.js`, `tailwind.config.js`, `wxt.config.ts`, `export default`, and `@codeframe/shared` fit together—and how React button clicks (`onClick`) trigger your own JavaScript inside the Popup Console.

---

### ✅ Task 2 — Round 2: Icons (`lucide-react`), Dashboard Link & Port Fix

- [x] **I Show (AI):** Imported `Zap` from `lucide-react` and placed it next to the `CodeFrame` title
- [x] **You Do (You):** Imported `ExternalLink`, added the **"Open Study Dashboard"** link (`target="_blank" rel="noreferrer"`), fixed the Tailwind `flex` & icon sizing (`h-5 w-5`), and fixed the WXT/Next.js port `3000` clash (`port: 3002` in `wxt.config.ts`)
- [x] **We Test:** `pnpm --filter extension build` and `pnpm --filter extension check-types` both passed with zero errors, and `localhost:3000` works cleanly!
- **💡 What you learned:** Named icon imports (`{ Zap, ExternalLink }`), why `flex` (not `display-flex`) and sizing icons vs. containers matter in Tailwind, why new tabs in popups need `target="_blank" rel="noreferrer"`, and how to fix port conflicts between two dev servers.

---

### ✅ Task 3 — Round 1: Floating Sidebar UI on YouTube (Shadow DOM)

- [x] **I Show (AI):** Replaced starter `content.ts` with `entrypoints/youtube.content/` using WXT's Shadow DOM (`createShadowRootUi`) + `cssInjectionMode: 'ui'`, and explained `index.tsx`, `style.css`, and `Sidebar.tsx` line by line
- [x] **You Do (You):** Added video URL & title logs inside `useEffect` and `handleCaptureClick`, fixed `{video.videoId}`, and rendered `<p>{video.videoTitle}</p>` inside the sidebar
- [x] **We Test:** Verified `<codeframe-sidebar>` + `#shadow-root (open)` on YouTube, and confirmed `pnpm --filter extension check-types` and `pnpm --filter extension build` both exited `0`!
- **💡 What you learned:** How Shadow DOM + `cssInjectionMode: 'ui'` stop CSS leaks both ways, what `ctx` and `onMount`/`onRemove` do, how `window.location` vs. `document.querySelector` read YouTube, why `useState(() => ...)` avoids wasted re-runs, and how `useEffect` + `MutationObserver` detect YouTube video switches without a page reload.

---

### ✅ Task 4 — Round 1: Find YouTube's `<video>`, Skip Ads & Pause It

- [x] **I Show (AI):** Created `apps/extension/utils/captureFrame.ts` with just the YouTube ad check (`.ad-showing`) and finding the `<video>` element
- [x] **You Do (You):** Checked if the video stream loaded (`!video || video.videoWidth === 0`), paused it (`video.pause()`), logged its width/height, and called `captureYouTubeFrame()` from `handleCaptureClick` in `Sidebar.tsx`
- [x] **We Test:** Tested BOTH live on YouTube! Caught a real ad (`{ok: false, error: 'Please wait for the YouTube ad to finish before capturing.'}`) and paused the real video (`Paused video: 854 480` → `{ok: true, width: 854, height: 480}`)!
- **💡 What you learned:** How `document.querySelector(...)` matches tags vs. `.class` names, why `<HTMLVideoElement>` hints are needed when a `.class` is attached to `'video'`, why `'video.html5-main-video' || 'video'` has a specific Plan A + backup Plan B, and how `videoWidth`/`videoHeight` give the real video stream resolution instead of the CSS box size on screen.

---

### ✅ Task 4 — Round 2: Snap the Paused Frame onto an Invisible `<canvas>`

- [x] **I Show (AI):** Updated `CaptureResult` in `captureFrame.ts`, added reader-friendly `if / else` width cap (`1280px` with single-division proportional height + `// Compact shortcut:`), created offscreen `<canvas>`, and grabbed `ctx` (`getContext('2d')`)
- [x] **You Do (You):** Inside `try / catch`, stamped the video (`ctx.drawImage`), exported WebP (`canvas.toDataURL('image/webp', 0.85)`), logged KB size, and returned `timestamp` (`Math.floor`) + `frameBase64`
- [x] **We Test:** Built and clicked **"Capture Current Frame"** on YouTube — logged `Captured frame: 854 x 480 30 KB`, `timestamp: 43`, and `{ ok: true, frameBase64: "data:image/webp;base64,..." }`!
- **💡 What you learned:** Why `<canvas>` is the drawing pad and `ctx` is the paintbrush (not the image itself), why `canvas.width` & `canvas.height` scale proportionally (`(height * maxWidth) / width`), `Math.round` vs. `Math.floor`, why `try / catch` catches explosions that `if / else` misses, and what Base64 WebP image strings look like.

---

### ✅ Task 4 — Round 3: Show the Captured Screenshot Preview in `Sidebar.tsx`

- [x] **I Show (AI):** Added `capturedFrame` and `captureError` state in `Sidebar.tsx`, handled `if (result.ok) ... else ...` in `handleCaptureClick`, cleared state on video switch, and rendered the error banner
- [x] **You Do (You):** Rendered `{capturedFrame && (...)}` with the `<img src={capturedFrame} ... />` preview and **"Clear preview"** button (`onClick={() => { setCapturedFrame(null) }}`)
- [x] **We Test:** Verified live on YouTube! Clicking **"Capture Current Frame"** paused the video, logged `854 x 480 122 KB` (`timestamp: 5`), displayed the frozen frame inside the sidebar, and **"Clear preview"** restored the initial hint cleanly!
- **💡 What you learned:** How React conditional rendering (`{condition && (...)}`) swaps between error, preview, and empty states, why `w-full` fits any YouTube stream (`144p`–`4K`) inside the `380px` sidebar without overflowing or shrinking left, what `object-cover` does, and how `setTimeout` + `clearTimeout` + `MutationObserver` keep YouTube titles & state synced cleanly.

---

### ✅ Task 5 — Round 1: Format Timestamps & Jump YouTube to Any Second

- [x] **I Show (AI):** Extracted shared `findYouTubeVideo()` helper and added `formatTimestamp(totalSeconds)` in `captureFrame.ts` (handling `MM:SS` & `H:MM:SS` with `padStart`)
- [x] **You Do (You):** Wrote `seekYouTubeVideo(seconds)` in `captureFrame.ts` to find `<video>`, clamp `video.currentTime`, play safely with `.catch(() => {})`, and log the timestamp
- [x] **We Test:** Verified `pnpm --filter extension check-types` (`tsc --noEmit`) passed with `0` errors!
- **💡 What you learned:** Why `formatTimestamp` just turns seconds into human text while `captureYouTubeFrame` reads `video.currentTime` and `seekYouTubeVideo` sets `video.currentTime` to teleport the video back—and why `.catch(() => {})` prevents auto-play promise errors.

---

### ✅ Task 5 — Round 2: Clickable `[MM:SS]` Timestamp Badge in `Sidebar.tsx`

- [x] **I Show (AI):** Imported `formatTimestamp` & `seekYouTubeVideo` in `Sidebar.tsx`, added `capturedTimestamp` state, and saved/cleared it alongside `capturedFrame`
- [x] **You Do (You):** Placed the clickable `[00:01 ▶]` jump badge and `Clear` button cleanly side-by-side above the captured `<img>`
- [x] **We Test:** Tested live on YouTube! Scrubbing away and clicking `00:01 ▶` jumped the video back and resumed play, and `Clear` wiped both preview & time cleanly!
- **💡 What you learned:** Why checking `capturedTimestamp !== null` prevents a `0` bug at `0:00`, how moving `setCapturedTimestamp(null)` onto `Clear` keeps the jump badge reusable, and how to tune Antigravity Tab (`Slow` / `Tab to Jump: Off`) so autocomplete stops colliding mid-word.

---

### ✅ Task 5 — Round 3: Quick Note, Optional Code & Save Locally (`browser.storage.local`)

- [x] **I Show (AI):** Added `SnippetDTO` type import, `userNote` / `manualCode` / `savedSnippets` states, the **Quick Note** input box, and the starter `handleSaveSnippet` builder
- [x] **You Do (You):** Switched to WXT's `browser.storage.local.set({ codeFrame_snippets: nextSnippets })`, reset all 4 preview/input states, and added the optional Code `<textarea>` + green **"Save Snippet"** button
- [x] **We Test:** Verified live on YouTube! Capturing, typing `"zxc"`, and clicking **"Save Snippet"** cleared the preview and logged 4 saved cards (`[codeFrame_snippets] : (4) [...]`) in Console!
- **💡 What you learned:** Why `chrome.storage.local` / `browser.storage.local` needs `await` and isolates extension data from `youtube.com`'s 5 MB `localStorage`, why TypeScript skips labels when initial values already have a clear type (`.trim()`, `''`), why `if ("")` is `false` (turning empty notes cleanly into `null`), and why `React setState` prints the previous value inside the same click handler.

---

### ✅ Task 5 — Round 4: Reload Saved Cards & Show the Cards List in `Sidebar.tsx`

- [x] **I Show (AI):** Added a `useEffect` calling `browser.storage.local.get('codeFrame_snippets')` on load, checked `Array.isArray(items)`, filtered `videoSnippets` for the active video, and added the `"Saved Snippets"` header container
- [x] **You Do (You):** Rendered `videoSnippets.map((snippet) => ...)` cards with clickable timestamp jump buttons (`seekYouTubeVideo(snippet.timestamp)`), optional `{snippet.userNote}` paragraph, and `<pre>` code box
- [x] **We Test:** Verified live on YouTube (`FINAL LIFE: End of an era`)! After refreshing YouTube, `SAVED SNIPPETS (3)` reloaded from `browser.storage.local` (`00:16 ▶`, `00:02 ▶`, `05:07 ▶`), cards without notes skipped the note line cleanly, and clicking `00:02 ▶` jumped YouTube right back to `0:02` and played!
- **💡 What you learned:** Why Chrome storage returns a dictionary object (`stored.codeFrame_snippets`), what `Array.isArray(...)` checks, what `as SnippetDTO[]` tells TypeScript (and why it compiles away at runtime), and why the `<pre>` (preformatted text) tag preserves exact spaces, indentation, and line breaks for saved code.

---

### ✅ Task 6 — Round 1: Server Setup, CORS & First `/api/health` Endpoint (`apps/web`)

- [x] **Setup (AI):** Installed `@codeframe/shared` + Tailwind v4 (`tailwindcss`, `@tailwindcss/postcss`, `postcss`) in `apps/web`, added `postcss.config.mjs`, updated `globals.css` (`@import "tailwindcss";`) and `tsconfig.json` (`@/*` alias), and configured `next.config.js` (`transpilePackages` + `/api/*` CORS headers)
- [x] **I Show (AI):** Created `apps/web/app/api/health/route.ts` with the `OPTIONS` CORS preflight handler and starter `GET()` function
- [x] **You Do (You):** Inside `GET()`, logged `[CodeFrame API] GET /api/health` in `web#dev` terminal and returned `NextResponse.json({ status: "ok", service: "codeframe-api", timestamp: new Date().toISOString() })`
- [x] **We Test:** Opened `http://localhost:3000/api/health` in Chrome (`status: "ok"`) and watched `GET /api/health` log live in the `web#dev` server terminal!
- **💡 What you learned:** Why `OPTIONS` is Chrome's silent permission knock (returning headers on a `204` envelope), why only the browser/extension initiates HTTP requests (never the backend server), why API `console.log` prints in the Node terminal (`web#dev`) only when the URL is requested, and why `new Date().toISOString()` gives a universal UTC timestamp while `Date()` without `new` returns plain local string text.

---

## ⏳ Active Round (Up Next — One Tiny Piece at a Time!)

### ⬜ Task 6 — Round 2: Save & Read Real JSON Files (`apps/web/lib/storage-adapter.ts`)

- [x] **I Show (AI):** Created `apps/web/lib/storage-adapter.ts` with the `StorageAdapter` contract, `readSnippetsFile()`, and `listSnippets(videoId?)`
- [ ] **You Do (You):** Fill in `saveSnippet(snippet)` inside `LocalJsonStorageAdapter` to read existing cards, prepend the new card, create `.data`, write `snippets.json`, and log `[CodeFrame Storage]`
- [ ] **We Test:** Run `pnpm --filter web check-types` (`0` errors), ready to hook into `/api/snippets` & `/api/extract`!
- **💡 What you learned:** _(We will fill this in once Task 6 — Round 2 is ticked off!)_
