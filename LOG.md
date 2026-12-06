# CodeFrame — Live Learning & Build Log (`LOG.md`)

> **How this log works:** We only put the **current round** we are actively working on here (plus the rounds we've already finished). As soon as you finish and test a round, we tick the checkboxes `[x]`, write a 1-line summary of what you learned, and add the next round below!

---

## 📍 Current Bookmark (Where We Are Right Now)

- **Current Task:** Task 4 — Grab Just the Video Screenshot (`apps/extension`)
- **Current Round:** **Task 4 — Round 1** (Waiting on **Your Turn**: check video ready, pause it & call `captureYouTubeFrame()` in `Sidebar.tsx`)
- **Active Files:** `apps/extension/utils/captureFrame.ts` & `apps/extension/entrypoints/youtube.content/Sidebar.tsx`
- **Status:** "I Show" done (`captureFrame.ts` created with ad-check + `<video>` finder). Waiting for you to do "You Do" and test on YouTube!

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

## ⏳ Active Round (Up Next — One Tiny Piece at a Time!)

### ⬜ Task 4 — Round 1: Find YouTube's `<video>`, Skip Ads & Pause It
- [x] **I Show (AI):** Created `apps/extension/utils/captureFrame.ts` with just the YouTube ad check (`.ad-showing`) and finding the `<video>` element
- [ ] **You Do (You):** Check if the video stream has loaded (`video.videoWidth === 0`), pause it (`video.pause()`), log its width/height, and call this helper from `handleCaptureClick` in `Sidebar.tsx`
- [ ] **We Test:** Click **"Capture Current Frame"** on YouTube and confirm the video pauses and prints its resolution in the `F12` Console!
- **💡 What you learned:** *(We will fill this in once Task 4 — Round 1 is ticked off!)*
