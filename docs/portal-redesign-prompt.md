# ReviewBoost portal: full UI redesign (master prompt)

You are redesigning the UI of the ReviewBoost portal at `D:\All Portal\review-system`. The goal is a best-in-class SaaS app: full-width, light, colourful, square, with its own signature animations. It must look like the same product as the marketing website at `D:\All AI Generated Website\review-agent`, and it must keep every feature, route, API call and piece of business logic working exactly as it does now.

## 1. What exists today

**The portal**

- **Stack:** Vite 5, React 18, react-router-dom 6 (`src/router.jsx`), Tailwind CSS 3.4 (`tailwind.config.js`, `src/index.css`), plain JSX (no TypeScript).
- **Libraries:** recharts and echarts (charts, word cloud), lucide-react, react-hook-form, @tanstack/react-table, react-select, react-phone-input-2, bootstrap-daterangepicker, sweetalert2, sonner, react-hot-toast, react-countup, qrcode.react, jspdf.
- **Current look (being replaced):** indigo, lavender and pink "glassmorphism" in Inter. It uses `backdrop-blur` glass cards in 35 files, purple glow shadows, a radial-gradient body wash, and about 1,400 `rounded-*` classes.
- **Route areas:**
  - Public: `/`, `/landing`, `/support`
  - Auth: `/login`, `/signup`, `/verify-otp`, `/complete-profile`, `/forgot-password`, `/set-password`, `/reset-password`
  - Onboarding: `/onboarding`
  - App, under `/app`: dashboard, qr-codes (list, new, compare, detail, print), feedback (inbox, detail), locations (list, overview, metrics, new), reviews (list, detail), removal-center, competitors and competitor-analysis, branding and branding-tools, google-my-business and google-integration, settings (business, branding, google, account, billing), upgrade, support
  - **Customer flow `/r/:code`** (great, not-great, feedback, thanks): what the business's customers see on their phones after scanning a QR code.
- **Shell:** `components/layout/AppShell.jsx`, `Sidebar.jsx`, `Topbar.jsx`, `Breadcrumbs.jsx`, `AuthLayout.jsx`, `CustomerLayout.jsx`.
- **UI primitives:** `components/ui/*`, including Button, Input, Select, Modal, Drawer, Table, DataTable, Badge, StatCard, Skeleton, EmptyState, Stepper, Switch, StarRating, DateRangePicker and ReviewStarLoader.

**The marketing website (the design source of truth, read-only)**
Read these files before designing anything, and reuse their values exactly:

- `src/app/globals.css`: every colour token, the fluid type scale, the breakpoints and the keyframes (`logo-fill`, `wipe-x`, `sq-pop`, `star-pop`, `pop-in`, `tick-up`, `grow-y`, `slide-in`, `drop-in`, `sweep-y`, `hl-draw` and others).
- `src/components/layout/logo.tsx`: the wordmark and the `LogoA` star mark, with the one-shot colour-fill wave (static clip wrappers so the wave never adds page height).
- `src/components/motion/logo-loader.tsx`: the loader. The logo fills letter by letter, a four-colour bar fills underneath, then the logo flies into the header logo. It runs once per tab (sessionStorage) and is skipped under reduced motion.
- `src/components/home/live.tsx`, `dashboard-demo.tsx`, `competitor-demo.tsx`, `reply-demo.tsx`, `studio-demo.tsx`, `print-studio.tsx`, `flow-demo.tsx`, `phone-screens.tsx`: the "live card" style. These are the website's mock-ups of this very portal, so the real portal should look like their grown-up version.
- `src/components/motion/pause-offscreen.tsx`: how animations are paused off-screen.

Open both projects in a browser first (website: `npm run dev` there, or the user's server on :3000; portal: `npm run dev` here). Screenshot the current portal pages as a "before" set.

## 2. Design system (non-negotiable)

**Colour.** Replace the indigo, lavender and pink palette everywhere with the website's tokens:

- **Four accent colours:** `g-blue #3b7df2`, `g-red #e5483a`, `g-yellow #f7b708`, `g-green #2e9e55`.
- **Soft tints:** `#e9f1fe`, `#fdecea`, `#fef6de`, `#e7f5ec`.
- **Semantic roles:**
  - Surfaces: `canvas #ffffff`, `canvas-end #f7f9fc`, `surface #ffffff`, `surface-2 #f2f4f7`.
  - Text: `ink #1b1e23`, `copy #42464d`, `muted #5f646b`.
  - Lines: `line #e3e6eb`, `line-strong #cfd4db`.
  - Primary: `primary #2a66d9`, `primary-hover #2253ba`, `primary-soft #e9f1fe`, `primary-ink #2458c4`.
  - Status: `success #1a7640`, `warning #8a5f00`, `danger #c53a2d`, each paired with its soft tint.
  - Other: `star #f7b708`, `ring #3b7df2`.
- **Brand ramp:** 50 `#f2f7ff` through 950 `#0a1d51`, with exactly `#337afa` at 500. Copy the whole ramp from globals.css.
- **Colour rules:**
  - Colour means something. Blue: primary and scans. Green: positive, great, replied. Red: negative, not-great, removal. Yellow: stars and ratings.
  - Use plain accents for decoration, the `-ink` and semantic colours for text, and the soft tints for backgrounds.
  - Never use purple, violet, indigo, pink, gradient text, glow blobs, glass blur or a radial-gradient page wash.

**Type.** Use Google Sans (UI), Google Sans Flex (display numbers and headings) and Google Sans Code (codes, IDs, QR short codes), loaded from Google Fonts in `index.html` with preconnect and `display=swap`. Remove Inter. Port the website's fluid type scale (`text-display`, `text-h1`…`text-h6`, `text-lead`, `text-body`, `text-small`, `text-caption`, `text-label`) as Tailwind `fontSize` entries. Use tabular numbers for every metric.

**Square.** No border radius anywhere. Only true circles stay round: avatars, status dots, the switch knob, the QR camera lens and similar. Replace soft shadows with 1px `line` borders. Allow one crisp shadow for floating layers only (menus, modals, toasts).

**Full width, no container.** The app uses the whole viewport:

- A fixed sidebar, then a fluid content area with fluid side padding `clamp(16px, 2vw, 40px)`.
- No centred `max-w-*` page wrappers.
- Grids use the extra width at 1440–1920+ by adding columns (auto-fit and minmax bento grids), not by adding whitespace.
- Long reading text (forms, review bodies) can be capped inside its own card, but never the page itself.
- Dashboards show the key KPIs and the main chart above the fold at 1440×900.

**Breakpoints.** Add the kavan desktop-first screens to `tailwind.config.js`, keeping Tailwind's existing `sm/md/lg/xl` so nothing breaks mid-migration. Use the new screens for everything you rewrite:

- `max-bp1800` ≤1799
- `max-bp1700` ≤1699
- `max-bp1680` ≤1679
- `max-bp1600` ≤1599
- `max-bp1500` ≤1499
- `max-bp1400` ≤1399
- `max-bp1300` ≤1299
- `max-bp1200` ≤1199
- `max-bp1024` ≤1023
- `max-bp992` ≤991
- `max-bp801` ≤800
- `max-bp768` ≤767
- `max-bp576` ≤575
- `max-bp481` ≤480
- `max-bp390` ≤389
- `max-bp375` ≤374

**Feel.** Colourful, low on text, live. Cards show real data visually (bars, stars, sparklines, coloured chips) rather than paragraphs. Use icons from lucide-react at one consistent stroke width. Every empty state gets a small crafted illustration built from the four colours and squares, never a grey box with a sentence.

**Two exceptions.** These must stay as they are:

1. **The customer flow and the QR print template** use the business's own brand colour (`--brand` / `--brand-fg` in `CustomerLayout.jsx`, `primaryColor` in `PrintTemplate.jsx`, `readableTextColor` in `lib/contrast.js`). Keep that dynamic colour working. Restyle the layout around it in the new square system, and change only the fallback colours `#4F46E5` and `#B45309` to `#2a66d9`.
2. **The product name is ReviewBoost** (one word, capital R and B). Port the website's wordmark from `src/components/layout/logo.tsx`: "Review" in red, blue, yellow, red, green, yellow; a blue B carrying a yellow star; then "oost" in green, red, blue, green. Use the dotless ı with a separate dot that hops, `opsz` pinned at 22, and the one-shot liquid wave. Also port `LogoMark` (the star B) for the collapsed sidebar, the favicon and the app icons. The source artwork is `docs/brand/ReviewBoost-logo.gif` in the website repo. Replace every "Review Agent" with ReviewBoost.

## 3. Animation system (signature, smooth, never annoying)

Add `gsap` and `@gsap/react` and nothing heavier. Use CSS keyframes and the Web Animations API for small effects. Do not add Lenis: app panels scroll natively.

**Rules**

- Animate `transform` and `opacity` only.
- No animated blur.
- No `visibility`/`autoAlpha` tweens on big subtrees.
- Nothing loops forever; skeleton shimmer only while loading.
- Pause off-screen loops.
- Under `prefers-reduced-motion`, show the final states.
- Never delay data: content renders immediately and the motion is decoration on top.
- An effect runs once per mount, not on every re-render or poll.

**Signature set.** Make the plan your own, but keep this identity:

1. **Loader.** Replace `ReviewStarLoader` with a port of the website's logo-fill loader. The logo flies into the sidebar logo, about 1.6 s, once per session. Use the same logo wave on sidebar logo hover.
2. **Route change.** A thin four-colour progress bar at the top (blue, red, yellow, green segments) driven by react-router navigation state. New page content rises 12px and fades in over about 250 ms. No full-page wipes inside the app.
3. **KPIs.** Numbers roll up (react-countup is already installed) and a coloured underline grows (`wipe-x` / `grow-y`). Trend chips tick in (`tick-up`).
4. **Charts.** Restyle recharts and echarts to the tokens: square bars, `line` grid, `ink` tooltip. Lines draw in left to right with a single clip wipe, bars grow from the baseline with a short stagger, and the word cloud pops in by weight. This happens once, on first view.
5. **Stars.** Ratings fill yellow left to right (`star-pop`).
6. **QR studio.** A scan line sweeps the preview when a QR code is generated or changed (`sweep-y`), with one cover wipe and not per-module animation. The print preview drops in like a sheet of paper.
7. **Feedback and reviews.** New items slide in with a sentiment-coloured left edge (green or red). Replying flips the status chip with `sq-pop`.
8. **Tables and lists.** The first 12 rows stagger in at 30 ms each, then stop. Row hover shows a 2px coloured left edge.
9. **Cards.** On hover a card lifts 2px and a bottom edge grows in that card's category colour. Pressing a button gives `btn-press`.
10. **Customer flow (phones).** Answer tiles pop in. A "great" answer triggers a one-time burst of small four-colour squares and stars. The thanks page draws a check mark (`hl-draw`). Keep these light: it must hit 60 fps on a low-end phone.
11. **Toasts, modals and drawers.** Square, token-coloured. Restyle sweetalert2, sonner and react-hot-toast to match, keeping only one toast library visible in the UI if possible. Modals scale from 0.98 and fade in. Drawers slide in.

Before writing animation code, show me a short table (area → animation → files) and wait for my OK. Everything else in this prompt is already approved.

## 4. How to work

**Order of work.** Commit nothing unless I ask. Run the app after each phase.

1. **Audit.** Take "before" screenshots of every route at 1440 and 390. Grep the scale of the work (`rounded-`, `glass-`, `backdrop-blur`, `shadow-glow`, `indigo`, `purple`, `pink`, `lavender`, hard-coded hex values in components and charts) and report the counts.
2. **Tokens first (biggest win).** Rewrite `tailwind.config.js` and `src/index.css` with the new palette, fonts, type scale and breakpoints:
   - Remap the existing `brand` scale and the `surface` and `typography` names to the new values so current classes flip at once.
   - Set every `borderRadius` key to 0 except `full`.
   - Delete the glass classes, glow shadows and the body gradient.
   - Then review every `rounded-full` use and keep it only on true circles.
3. **Shell.** Restyle the sidebar (square nav items, an active item marked by a coloured bar, a collapsed icon rail, the logo with the hover wave), the topbar (business and location switcher, search, plan chip), the breadcrumbs, and the full-width content area. Mobile gets a drawer menu.
4. **Primitives.** Rework every component in `components/ui/` plus the third-party widgets (react-select, phone input, date range picker, sweetalert2, toasts) so the pages inherit the new look automatically.
5. **Pages, one area at a time.** Dashboard → QR codes → feedback → reviews → locations → competitors → removal center → branding → Google integration → settings and billing → upgrade → auth → onboarding → customer flow → landing, support and 404. Turn walls of text into visual cards. Keep every field, button, validation rule, API call and permission check.
6. **Motion** (after my OK on the table).
7. **QA.**

**Rules while working**

- Do not change API calls, routes, the session and auth logic, `lib/autoLogin.js`, permission checks or data shapes. This is a UI redesign only.
- Never touch `.env`, and never print secrets.
- If you need a logged-in session to see the app pages, ask me for test credentials. Do not invent or hard-code any.
- No hard-coded hex values in components: use tokens. Chart libraries that need raw values read them from one `src/lib/theme.js` that mirrors the tokens.
- Keep accessibility intact:
  - Visible focus rings (`ring`).
  - Tap targets ≥44px.
  - Body text and inputs ≥16px on mobile.
  - Contrast AA.
  - Escape and focus trapping in modals and drawers.
- Don't add new features or change copy meaning. You may shorten labels. Ask me first if a change would remove anything.

## 5. Quality gates (prove it before saying done)

Run all of these on a **production build** (`npm run build && npx vite preview --port 3300`; never use port 3100):

- `npm run build` passes with no new warnings, and the browser console has no errors on any route.
- **Responsive.** `node ~/.claude/skills/kavan-responsive-skill/scripts/responsive-audit.mjs http://localhost:3300/<route>` reports 0 errors at all 17 widths. Run it on the dashboard, QR list, QR create, feedback inbox, reviews, settings, login and the customer flow at minimum.
- **Smoothness.** `node ~/.claude/skills/kavan-gsap-animations/scripts/fps-test.mjs http://localhost:3300/<route> --seconds 20` must reach desktop ≥58 fps with ≤3% janky frames, and phone (4× CPU) ≥50 fps with ≤8% janky frames. Run it on the dashboard and the customer flow.
- **No "AI look".** `node ~/.claude/skills/kavan-color-fonts/scripts/ai-look-lint.mjs` (or the skill's equivalent) scores ≥85, with no purple, no gradients and no glass left.
- **Grep check.** Report the counts for `rounded-` (only `rounded-full` on true circles), `backdrop-blur`, `glass-`, `indigo`, `purple`, `pink`, `#4F46E5` and `#6366F1`. All should be zero or justified.
- **After screenshots.** Take every route at 1920, 1440, 768 and 390, and compare them side by side with the "before" set.

## 6. Report back

Give me:

- A per-area table (area → what changed → signature animation).
- The before and after screenshot paths.
- The responsive results per width.
- The fps results (desktop and phone).
- The grep counts.
- Anything you could not finish or that needs my decision.

Load and follow these skills while you work: kavan-section-design (layout and graphics craft), kavan-color-fonts (tokens and the AI-look lint), kavan-gsap-animations (motion and the 60 fps contract; adapt its Next.js components to Vite and React), and kavan-responsive-skill (breakpoints and the audit).
