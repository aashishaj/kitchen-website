# Kitchen contributor handoff

Last reviewed 16 December 2026. Start here whether you are a developer, Claude or Codex. This guide travels with the repository. You can work from a fresh clone without the original conversation, ZIP or design studies.

## Start here

**The illustrated site lives in `app/` on [main](https://github.com/aashishaj/kitchen-website/tree/main).** Start new work from the latest `main`. The `kitchen-illustrated` branch preserves the original import. Run commands from the directory containing this file and `package.json`. Check `git status -sb` and `git remote -v` before editing. Keep other people's uncommitted work intact.

Two generations of the website share this branch. The older static site is under `site/`. The inherited `netlify.toml` publishes that directory and the old `.claude/launch.json` serves it with Python. Those previews will show the wrong design. Use the npm commands below for the illustrated site. A push to this branch does not switch production to the illustrated app.

**Current checkpoint.** Both layouts, three sample demos, the signup form and a new 24-second film are implemented. The film is ready for owner review. The freezer shape is still undecided. No production launch, hosting migration or DNS change has been requested. Check the latest owner instructions before picking up a new task.

## Run the project

Use Node.js 22.13 or newer and npm. The app uses React, TypeScript, vinext/Vite and Cloudflare Workers. Commit changes to `package-lock.json` with any intended dependency changes.

On a fresh clone, install dependencies and generate the local Worker configuration.

```sh
npm ci
npm run build
```

For signup testing on a **fresh local database only**, run this once from the repository root. The initial SQL creates the reservations table. Reapplying it to an existing table will fail. Check for newer migrations in `drizzle/` before setting up a later revision.

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_sparkling_black_widow.sql
```

Start or resume with `npm run dev`. Use the URL printed by Vite. If a preview is already running, check that it serves this checkout before starting another.

| Destination | What to expect |
| --- | --- |
| [Kitchen](http://127.0.0.1:5173/) | Illustrated room on first visit. A returning visitor may see their saved layout. |
| [Simple View](http://127.0.0.1:5173/#simple) | Cookbook illustration, three demo rows, five expandable answers. |
| [Explore](http://127.0.0.1:5173/#explore) | Lower half of the room with the TV, Kiwi and table. |
| [Desktop film](http://127.0.0.1:5173/kitchen-walkthrough.mp4) and [portrait film](http://127.0.0.1:5173/kitchen-portrait.mp4) | Standalone media. Test the player in both layouts too. |

Use the header controls to change layout and theme. The browser remembers `kitchen-layout` and `kitchen-mode`. Use a fresh browser context to check first load. If the database binding is missing, check `.openai/hosting.json`, rebuild, then verify the local migration. Never point development tests at a production database.

## What Kitchen promises

Kitchen helps people run open-source apps on their own device. The visitor pastes a GitHub project link and clicks Run. Kitchen handles installation and database setup. The audience includes people who have never used a terminal. Explain the task in plain language before naming the technology.

This repository implements **the website and signup endpoint**. The demos and film illustrate the product with sample data. No GitHub code is downloaded or executed by the demos. They send no real quotes or emails. Avoid implying universal app compatibility, support for a specific OS, complete offline operation or a guarantee that data can never leave a device. Connected services can receive the information the user sends them.

## Where to make changes

| Area | Source and responsibilities |
| --- | --- |
| Page and dialogs | `app/page.tsx` contains `Home`, `Reader`, `Demo`, `Signup` and `Film`. Shared state coordinates the layout, theme, open panel, cooker and Kiwi. `app/layout.tsx` holds metadata. |
| Layout and styling | `app/globals.css` contains palette variables, room positions, breakpoints, animation timing and reduced-motion overrides. Check later rules for overrides. |
| Artwork | `app/furniture.tsx` renders `Piece` and `KitchenWindow`. `app/daylight-outlines.ts` and `app/night-outlines.ts` define separate cutouts for `public/room1.png` and `public/room0.png`. Both images use an 827 × 1902 coordinate system. |
| Moving objects | `app/kiwi.tsx` handles the dog, paths and bone. `app/fridge.tsx` handles the doors and packs. `app/salt.tsx` handles the shaker. `app/sprites.tsx` provides pixel sprites and sound cues. |
| Signup | `app/api/reserve/route.ts`, `db/index.ts`, `db/schema.ts` and `drizzle/`. The binding is named `DB`. |
| Film | `scripts/film-scene.mjs`, `scripts/film-score.mjs`, `scripts/render-walkthrough.mjs` and the rendered assets in `public/`. |
| Runtime | `package.json`, `scripts/run-framework.mjs`, `vite.config.ts`, `worker/` and `.openai/hosting.json`. See [README.md](README.md) for framework details. |

Follow imports from `app/page.tsx` to find the live UI. The older ASCII examples in `app/examples.tsx`, the static site and historical brief are reference material. Editing them will not update the current Simple View.

## Design decisions to preserve

- The owner chose the illustrated, retro pixel kitchen. Earlier ASCII chef and Monet explorations were retired. Use the existing Fraunces headings, DM Sans body, IBM Plex Mono details, warm paper colours and room artwork. Preserve sharp pixel edges, soft shadows and the distinct night palette.
- Kitchen View leads with “Paste a link. Get a working app.” Keep the Explore hit area close to its label. The decorative vine must never intercept the cooker button.
- Simple View leads with “Run open-source apps on your computer.” The owner preferred the cookbook, direct demo rows and plus/minus questions over a fictional shop landing page or a long uninterrupted explanation. Keep the clearer setup copy and native `details` and `summary` keyboard behaviour.
- The header says **Get early access** on phones and desktop. Only the bell says **Get updates**. The dining table says **Reserve a table** and matches the other object labels. All open the same signup form with Early access selected. On very narrow phones the layout switch uses an accessible icon.
- Avoid Mac-only claims and “private beta” language. Keep the kitchen references in the art and interactions. Use concrete examples and short sentences in product copy.

## Interaction rules and common regressions

| Interaction | Expected behaviour and why it matters |
| --- | --- |
| Day and night | Only the header switch and perched bird change theme. The window glass stays decorative. The parrot and owl fly only after a deliberate switch. Initial and restored themes load quietly. Check the 520 ms room crossfade, gentle star twinkle and reduced-motion end states. |
| Room artwork | Check plants, handles, stacked plates, mug, TV antenna and gaps under furniture in both themes. The source outlines differ. Reusing one outline caused chipped edges and visible scraps of background. Check both desktop and phone floor plans. |
| Cooker | The lid lifts, the room dims and the demo rises from the pot. Keep the short CSS lead-in and reduced-motion fallback. The earlier long timeout made the panel feel disconnected. Declare state before effects that use it. |
| Fridge | Fridge and freezer hinge independently. Keep the door above the contents during closing. Closed packs stay inert. Escape and outside clicks close doors. Keep the original clickable Kiwi photo, brass star and vertical pulls. Heavy rounded borders were rejected. |
| Kiwi | Clicking Kiwi, the bowl or her fridge photo sends her for a 2.2-second drink and back to the rug. Only the bone triggers pickup. Click it beside her paws to carry it back. One sprite follows her muzzle and stays in place during water trips. Swapping two images made the bone appear from nowhere. |
| Tap | Water runs for about 2.4 seconds. Check the flow, highlights and impact behind the basin rim. |
| Demos | The stove, freezer packs, Simple View and film lead into the same sample demos. Twenty quotes 12 bags for $216, Outline opens brew recipes and Metabase compares repeat orders. GitLab and ZIP artwork does not indicate implemented imports. |

**Unresolved design decision.** The owner liked the fridge colour but questioned the freezer top. A shallow top plane and softer curve were explored. A later proposal combined rounded shoulders with a light top plane. None was approved. If revisiting it, show the current door next to a labelled alternative at actual room scale, including the closing animation. Preserve the current door until the owner chooses.

## Watch the film

The 24-second simulation goes from a GitHub link through setup to a sample Twenty sale. It has an original instrumental score, a transcript, replay and a button into the interactive demo. The TV hover loop is silent and disabled under reduced motion. Keep the phone and landscape compositions readable. Rotating a phone during playback should not restart it.

The rendered files ship with the site. No video tooling is needed to run it. For film edits make Playwright with Chromium available to Node and install FFmpeg on PATH or set `FFMPEG` to its executable. Run from the repository root.

```sh
node scripts/render-walkthrough.mjs --preview
node scripts/render-walkthrough.mjs
```

The first command creates temporary stills for review. The second replaces `public/kitchen-walkthrough.mp4`, `kitchen-portrait.mp4`, `kitchen-tv.mp4`, `walkthrough.jpg` and `walkthrough-portrait.jpg`. Check the transcript, displayed duration, sound cues and demo details after any change. The old `scripts/film.py` renders an earlier version.

## Signup and release boundaries

`POST /api/reserve` accepts JSON with five required trimmed strings, each at most 500 characters. The keys are `name`, `email`, `company`, `dish` (the first app the visitor wants to try) and `tier`. Valid tiers are `Waitlist`, `Early access` and `Design partner`. Invalid input returns 400. The endpoint inserts a UUID and timestamp with the form values into the D1 `reservations` table and returns `{"ok":true}`. It does not send confirmation emails.

Keep the existing D1 setup. Supabase was discussed but never selected. For a launch, first confirm the deployment target, account and domain ownership. Test staging writes and lead retrieval with fictional data. Review privacy, spam protection, notifications, metadata, keyboard access, DNS and HTTPS. The existing hosting manifest identifies a specific project. A fork needs its own configuration. Obtain explicit authorization before changing hosting, production data or DNS.

## How to work with the owner and other editors

1. Check the requested scope, current branch, status and diff. Only one agent should edit at a time. Do not discard work left by another session. Use a feature branch and keep `main` intact.
2. Back up touched files before edits in the shared workspace under `../kitchen-snapshots/<date>-<topic>/`. Keep local snapshots outside Git. On a fresh clone, use Git history and preserve any uncommitted work separately.
3. For visual work, make one visible change at a time and show it before continuing to a different design decision. When an earlier decision is disputed, record both options, the evidence, trade-offs and the owner's ruling. Mark unresolved choices as pending.
4. Update this file when behaviour, setup or priorities change. In the original shared workspace, also update `../kitchen-worklog.md` and `../kitchen-claude-handoff.md` if present. These optional notes live outside the repository. New contributors do not need them.
5. Before a commit, inspect `git diff --cached --stat` and the actual staged changes. Use the intended author's Git identity. Check push authentication separately. Keep credentials, local D1 data, builds, dependency folders and unrelated files out of Git. Never paste credentials into chat.

## Verification checklist

- Run `npx tsc --noEmit` and `npm run build`. Check `git status -sb` afterwards. There is no project-wide automated browser test command.
- Check both layouts at 390 and 1280 px, day and night, with normal and reduced motion. Also check 320 px for header changes and landscape phones for media changes. Look for clipping, accidental scroll, hit areas that cover adjacent objects and browser console errors.
- Check keyboard focus, Enter or Space, Escape, outside click and switching views. Verify each demo opens the correct app. Open and close all five Simple View questions. Test the affected room objects through complete cycles.
- For signup changes, use a local test database and fictional data. Check validation, success, failure and the saved row. Avoid submitting real contact details.
- For film changes, open it from the TV and Simple View. Verify sound, controls, replay, transcript, closing and Try it yourself. Confirm playback stops on close.

## Recent work and next handoff

On 15–16 December the team moved from the static prototype to the illustrated app, repaired room cutouts and animations, separated Kiwi's drink and fetch trips, and restored the owner’s preferred Simple View. The current walkthrough replaced a shorter coffee-focused recording. The latest film pass passed TypeScript, a production build and Chromium playback checks in both views at 320 × 568, 390 × 844, 844 × 390 and 1280 × 830. Those checks do not establish production signup or deployment readiness.

Next, collect feedback on the film. If the owner moves to launch preparation, start with the staging checklist above. For each new handoff record the date, request, changed files, checks, decisions, outstanding questions and next step. Keep this overview current so the next reader can start here.
