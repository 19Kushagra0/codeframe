# CodeFrame — Guided Learning & Build Guide (`README.md`)

> **How our 3 guide files work together:**
>
> - **[README.md](./README.md) (this file):** Our **Guided Learning Rules** and quick terminal commands.
> - **[WORKPLAN.md](./WORKPLAN.md):** The **Big-Picture Roadmap** (Tasks 1–8).
> - **[LOG.md](./LOG.md):** Our **Live Round-by-Round Journal & Bookmark** (tracks only the current micro-round we are building, with `[x]` checkboxes as we go).

---

## 📍 Current Bookmark (See [LOG.md](./LOG.md) for Live Round Details)

- **Active Task:** Task 6 — Next.js Backend API, Local File Save & Mock AI (`apps/web`)
- **Current Round:** **Task 6, Round 1** (Web packages + Tailwind v4 + CORS setup & your first `/api/health` endpoint)
- **Last Completed:** Task 5 (Timestamps, YouTube seeking, local `browser.storage.local` save/reload, and saved snippet cards with `<pre>` & clickable jump buttons)

---

## 🎓 How We Learn & Build Together (Core Protocol)

### 1. Speak Like a Human

- Explain one idea at a time in plain, everyday English.
- Use simple visual diagrams (`──►`) instead of dumping long lists of filenames or code tags.
- Always state clearly what was added, changed, or removed so it's easy to track.

### 2. Never Dump Big Files — One Tiny Piece at a Time

- Never write a whole finished component/file at once (like putting 2 `useState`s, 2 `useEffect`s, and a whole UI together in one shot).
- Break every file into **tiny 1-concept rounds** (even small pieces like `useState`, `useEffect`, or helper checks).
- **Writing > Reading:** You learn by writing, not just reading—so even if it takes one small line at a time, we always split it so **you actually write code in every piece**.

### 3. The "I Show One $\rightarrow$ You Do One $\rightarrow$ We Test" Loop

For every small piece of a file:

1. **I Show One:** I write **only one tiny example** (e.g. one `useState`, one URL check, or one listener) and explain how it works in plain words.
2. **You Do One:** Using my example right above yours, **you write the next matching piece** yourself (and if it's a brand-new concept, I give you a small explained snippet first so you aren't guessing blind).
3. **We Test Live:** I tell you how to test that tiny piece right away in Chrome / Console before we add the next piece. If anything breaks, I read your code and help fix it.

### 4. Track Every Round in `LOG.md`

- Instead of writing 20 future rounds in advance, we **only add the current round** we are working on to **[LOG.md](./LOG.md)**.
- Each round in `LOG.md` has checkboxes for **I Show**, **You Do**, and **We Test**, plus a 1-sentence **"What you learned"** takeaway.
- As soon as a round passes testing, we tick its boxes `[x]` in `LOG.md` and add the next round below it.

### 5. The `📍 Bookmark` Rule for Side Questions

Whenever you pause to ask a question (_"Wait, what does that line do?"_ or _"Why do we do it this way?"_):

1. We save our exact stopping point in **`📍 Current Bookmark`** inside **[LOG.md](./LOG.md)** (and note it in chat).
2. We explore and answer your question completely.
3. When you're ready to continue, I read `LOG.md` and your current code/logs so we pick up from the exact line where we left off.

### 6. Reader-Friendly Code First (+ Optional Shortcut Comment)

- **Clarity beats cleverness:** Default to the **plain, reader-friendly version** (clear `if / else` blocks, descriptive names) _unless_ a shorter version has a real performance, precision, or bug-prevention edge.
- **Show the compact ("shortcut") version in a comment:** When we write the reader-friendly version, leave a short comment nearby (`// Compact shortcut: ...`) showing the terse/unfriendly equivalent too — so you recognize both styles in real codebases without getting tripped up while learning!

### 7. Keep Step Labels Only on Your Active Task

- **Helpful comments stay; step labels leave:** Only keep `[YOUR TURN]` (or step labels) on the **exact single task you are currently doing right now**.
- Once any step/round is finished, strip `[YOUR TURN]`, `[I SHOW]`, `Step`, and `Round` tags from finished code and replace them with clean, normal comments explaining _what_ the code does—so finished files stay clear and never look unfinished!

---

## 📝 Reusable Guided-Learning Prompt

> _"Switch to Guided Learning Mode for this project: don't build whole files for me all at once, and don't ask me to code from scratch with zero reference. Break each project feature into tiny building blocks using an **'I Show One $\rightarrow$ You Do One $\rightarrow$ We Test'** loop, and track each active round with checkboxes inside **`LOG.md`**. Whenever I ask a side question, save a **Bookmark** of where we paused in `LOG.md`, answer my question in plain human language, and then use `LOG.md` and my code/logs to resume from that exact spot."_

---

## ⚡ Quick Project Commands (Run from `codeframe/`)

- **Install / link all packages:** `pnpm install`
- **Run everything together (Web + Extension):** `pnpm dev`
- **Run only the Website (`localhost:3000`):** `pnpm --filter web dev`
- **Run only the Chrome Extension:** `pnpm --filter extension dev`
- **Check TypeScript across everything:** `pnpm check-types`

---

<details>
<summary><strong>Original Turborepo Starter Notes (Reference)</strong></summary>

This Turborepo includes the following packages/apps:

### Apps and Packages

- `web`: a [Next.js](https://nextjs.org/) app
- `extension`: a [WXT](https://wxt.dev/) Chrome Extension
- `@codeframe/shared`: shared TypeScript types across `web` and `extension`
- `@repo/ui`: a stub React component library
- `@repo/eslint-config`: `eslint` configurations
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

### Build & Develop

```sh
pnpm build
pnpm dev
pnpm check-types
```

</details>
