# Rock Fact on PCs without a graphics card: scroll lag, its cause and the fix

This document is for the AI (or developer) that will change the code. It is
self-contained: it says what was measured, what causes the lag, what to change
(file by file), and how to prove the change worked. Read the whole of it before
editing. The project's own rules in `CLAUDE.md` still apply: Tailwind v4 is
configured in CSS only (`app/app.css`), the React Compiler is on, and UI
primitives come from shadcn (`app/components/ui/`).

---

## 1. Short answer

**Yes, the app lags on a weak GPU, and the cause is one CSS property:
`backdrop-filter` (Tailwind `backdrop-blur*`) on large cards that scroll.**

- On a strong GPU (RTX 3080) every page scrolls at the monitor's full 144 fps.
- With the GPU switched off (Chrome `--disable-gpu`, software compositing, the
  worst case for a PC with weak or broken graphics), every scrollable page
  drops to **about 40 fps**, a frame every 25 ms, and **20–30% of frames take
  longer than 25 ms** (a visible stutter). In noisy runs it fell to 17–21 fps.
- Removing every `backdrop-filter` **except** the glass `PageHeader` brings the
  same pages back to **198–200 fps** in the same software mode, which is the
  measurement's ceiling. The glass header itself costs nothing measurable.
- CPU speed is not the problem: 4× CPU throttling changed nothing (about 40 fps
  with and without it). Shadows, gradients, motion animations, list length and
  the recharts chart made no measurable difference either.

The earlier note (`.claude/memory/scroll-lag-gpu.md`, 2026-11-26) recorded the
same lag on a laptop whose Chrome ran on its Intel UHD integrated GPU (240 Hz
screen, 1.5× scale). It was "fixed" by moving Chrome to the RTX card. That
fixes one machine; real office PCs only have the integrated GPU. The fix below
removes the cost in the app itself.

---

## 2. How it was measured

- **Machine:** Intel i7-14700KF, RTX 3080, 144 Hz monitor, Windows 11,
  Chrome stable, driven by `playwright-core` (headed window, not headless, so
  the real compositor runs).
- **Viewport:** 1440×860 at device scale 1 (a common office 1080p screen).
  A second pass at device scale 1.5 gave the same picture.
- **Weak GPU simulation:** Chrome started with `--disable-gpu`. `chrome://gpu`
  then reports *"Compositing: Software only"*, and WebGL runs on SwiftShader.
  Every pixel the GPU would draw is drawn by the CPU. This is harsher than a
  real Intel/AMD iGPU, so treat it as the worst case: if it is smooth here, it
  is smooth on any iGPU. CPU throttling (`Emulation.setCPUThrottlingRate`
  1× and 4×) was layered on top.
- **What was recorded:** a `requestAnimationFrame` loop records the time of
  every frame while `Input.synthesizeScrollGesture` (a real wheel scroll at
  1500 px/s) scrolls the page's scroll box down and up for 5 seconds. From the
  frame intervals: fps, median (p50) and p95 frame time, and the share of
  frames over 25 ms (a missed frame on a 60 Hz screen, felt as a stutter).
  Long animation frames (`PerformanceObserver('long-animation-frame')`) were
  also counted, to tell main-thread (JavaScript) cost apart from compositor
  (GPU) cost.
- **Data:** the stores were filled through the dev server's own modules: the
  warehouse's 266 seed stones, 60 extra customers and 60 saved invoices. Every
  list shows 20 rows per page.
- **Finding the cause:** each page was measured again with one style
  override injected (`page.addStyleTag`), to switch one suspect off at a time:
  all `backdrop-filter`, card blur only, header blur only, all `box-shadow`,
  all gradients, and "keep only the PageHeader's blur" at 12 px and at 4 px.
- The software-mode runs were repeated three times. The PC was shared with
  other work, so one run was noisier (lower base numbers). The ranking never
  changed between runs.
- In software mode Chrome is not tied to the monitor's refresh, so its ceiling
  is 200 fps (5 ms ticks). With the GPU it is the monitor's 144 Hz. "Smooth"
  below means p50 ≤ 16.7 ms (60 fps) with almost no frames over 25 ms.

---

## 3. Results

### 3.1 Scrolling, before any fix

| Page (route) | Blurred elements / blurred area* | GPU (RTX 3080) | Software, 1× CPU | Software, 4× CPU (3 runs) | p50 frame (software) | Frames > 25 ms (software) |
|---|---|---|---|---|---|---|
| Stone invoice draft (`/issue_receipt`) | 7 / 173% | 144 fps | 42 fps | 42 / 44 / 45 fps | 25 ms | 22–23% |
| Invoice list (`/issue_receipt` → لیست فاکتورها) | 3 / 157% | 142 fps | 39 fps | 43 / 43 / 43 fps | 25 ms | 27–32% |
| Warehouse (`/warehouse`) | 3 / 154% | 142 fps | 39 fps | 17 / 42 / 42 fps | 25 ms | 16–88% |
| Customers (`/customer_registration`) | 3 / 181% | 142 fps | 42 fps | 21 / 47 / 46 fps | 20 ms | 13–92% |
| Accounting overview (`/accounting`) | 5 / 71% | 141 fps | 43 fps | 38 / 66 / 64 fps | 15 ms | 6–59% |
| Settings (`/settings`) | 5 / 110% | 144 fps | 45 fps | 29 / 49 / 49 fps | 20 ms | 5–74% |
| Home (`/`) | 1 / 8% | does not scroll | | | | |

\* Blurred area = total area of elements with a `backdrop-filter`, as a share
of the viewport. Above 100% means the blurred cards are taller than the screen.

The accounting overview scrolls less (216 px of scroll at this size, with an
empty ledger), so it has fewer stutters in the quieter runs. The cost is the
same.

### 3.2 Which property costs what (software, 4× CPU)

Frames per second while scrolling, with one thing switched off:

| Page | Nothing off | Only PageHeader blur kept (12 px) | Only PageHeader blur kept (4 px) | All blur off | Shadows off | Gradients off |
|---|---|---|---|---|---|---|
| Invoice draft | 42–45 | **198** | 200 | 198–200 | 49 | 45 |
| Invoice list | 43 | **199–200** | 200 | 200 | 27 | 25 |
| Warehouse | 17–43 | **200** | 200 | 117–200 | 22 | 21 |
| Customers | 21–47 | **200** | 200 | 183–200 | 32 | 29 |
| Accounting | 38–66 | **200** | 200 | 138–200 | 47 | 44 |
| Settings | 29–49 | **200** | 200 | 199–200 | 56 | 49 |

("Shadows off" and "Gradients off" were measured in the noisy run. Compare
them with that run's base: 17–43 fps. They are within noise of the base, so
neither shadows nor gradients matter.)

Reading the table:

1. **The blurred cards are the whole problem.** With only the glass
   `PageHeader` still blurring, every page is at the ceiling.
2. **The glass `PageHeader` is cheap**, because it covers only about 8% of the
   viewport. Its blur radius (12 px vs 4 px) makes no difference. The
   look the user chose on 2026-10-29 (content scrolling under a glass header)
   can stay.
3. **`box-shadow` and gradients cost nothing measurable.** Don't touch them.

### 3.3 Other things checked

| Suspect | Result | Verdict |
|---|---|---|
| CPU speed (4× throttle vs none) | Software scroll 39–45 fps at 1×, 42–45 fps at 4× | Not the cause |
| Long lists / virtualization | Every list is paginated at 20 rows; pages have 180–470 DOM elements | Not needed |
| `content-visibility: auto` | Same reason: nothing long to skip | Not needed |
| Tab switching (`AnimatedSections`, motion) | Software 1×: 108–145 fps during the switch, worst frame 20–60 ms. At 4× CPU the worst frames (60–350 ms) are main-thread React rendering of the new tab in the **dev** build, the same with the GPU on | Not a GPU problem (see §6) |
| Dialog opening (overlay `backdrop-blur-xs`, warehouse item dialog) | Software: 111 fps during the open animation, worst frame 45 ms, 8% of frames > 25 ms; without blur 179 fps, worst 20 ms, 0% | Small cost. Fixed by Lite mode (§5) |
| Recharts on the accounting overview | Accounting scrolls at 200 fps once card blur is gone | Not a cost |
| Device scale 1.5 (hi-DPI laptop) | Software: 44–46 fps before; 150–158 fps with card blur removed; 175–199 fps with all blur removed | Same cause, same fix |

### 3.4 Why the blurred cards are so expensive

`backdrop-filter: blur()` makes the browser copy everything behind the
element, blur it, and composite it again. While a blurred element moves (any
card inside the scroll box moves on every scrolled frame), that work is redone
**every frame** for the element's **whole area**, including the parts that are
off screen inside a tall layer. The cards here are large (list cards are
taller than the screen, so 150–180% of the viewport is being blurred), and a
software or integrated GPU cannot do that 60 times a second.

**The blur on these cards is also invisible.** Every card is
`bg-white/90 backdrop-blur` (or `bg-white/85 backdrop-blur-md`) sitting on a
plain white page (`body` is `bg-white`; no page sets another background).
Blurring white gives white, and 90% white over white is white. The only blur
that is actually seen is the fixed `PageHeader`, which content scrolls under.

Checked with screenshots (2026-12-10, six pages, scrolled so content sits
under the glass header, with the step 1 change injected as CSS): backgrounds,
borders, shadows, colours and the glass header were identical. The only pixels
that changed were inside text glyphs (0.6–2.2% of the screen). Inside a
`backdrop-filter` layer Chrome draws text with grey anti-aliasing; on an
opaque card it can use Windows ClearType (sub-pixel) anti-aliasing, so the
text becomes slightly sharper. Nothing else changes.

---

## 4. The fix, step 1 (required): drop the invisible card blur

This alone brings every measured page from about 40 fps to the ceiling in the
worst case. It has no visible effect and needs no settings.

### 4.1 Rule

- A surface that sits on the white page gets an **opaque** background and **no
  `backdrop-blur`**: `bg-white/90 backdrop-blur` → `bg-white`,
  `bg-white/85 backdrop-blur-md` → `bg-white`.
- A tinted translucent surface on white becomes the opaque colour it already
  shows. For `bg-[#f6f1e7]/75` over white that is `bg-[#f8f4ed]`
  (0.75·tint + 0.25·white per channel).
- Keep `backdrop-blur-md` **only** on `app/components/ui/PageHeader.tsx`, the
  fixed glass header that content scrolls under.
- Leave the shadcn overlays (`ui/dialog.tsx`, `ui/alert-dialog.tsx`,
  `ui/sheet.tsx`: `supports-backdrop-filter:backdrop-blur-xs`) as they are.
  They don't scroll, and Lite mode turns them off on weak machines (§5).
- Leave borders, `shadow-*` and gradients alone. They were measured and cost
  nothing.

### 4.2 Every place to change

Line numbers are from 2026-12-10. Search for the class string if they moved.
Run `grep -rn "backdrop-blur" app` before and after: afterwards only
`ui/PageHeader.tsx` and the three `ui/` overlays may remain.

| File | Current classes | Change to |
|---|---|---|
| `app/components/header.tsx:11` (top app bar, static, nothing scrolls under it) | `bg-white/80 backdrop-blur-md` | `bg-white` |
| `app/components/warehouse/ItemsCard.tsx:100` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/customers/CustomersList.tsx:61` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/invoices/InvoicesList.tsx:96` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/invoices/InvoiceDetails.tsx:65` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/floating-table/InvoiceTableCard.tsx:27` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/invoice/InvoiceInfo.tsx:38` | `bg-white/90 backdrop-blur relative z-9` | `bg-white relative z-9` (keep `relative z-9`: the date picker needs it) |
| `app/components/invoice/InvoiceSummary.tsx:91` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/invoice/ExplanaitionCard.tsx:18` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/record-view/ViewHeader.tsx:28` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/accounting/shared/FormCard.tsx:27` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/accounting/purchases/PurchasesList.tsx:76` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/accounting/money/MoneyList.tsx:59` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/accounting/cheques/ChequesList.tsx:85` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/accounting/treasury/AccountStatement.tsx:60` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/settings/common.tsx:161` (settings section card) | `bg-white/85 backdrop-blur-md` | `bg-white` |
| `app/components/settings/sections/Backup.tsx:43, 120` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/settings/sections/Privacy.tsx:24, 86` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/settings/sections/company/CompanySection.tsx:18` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/settings/sections/company/ContactInfo.tsx:41` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/settings/sections/invoice/InvoiceSection.tsx:63, 124` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/settings/sections/numbering-section/NumberingSection.tsx:55, 108` | `bg-white/90 backdrop-blur` | `bg-white` |
| `app/components/settings/Tablist/index.tsx:19` | `bg-[#f6f1e7]/75 backdrop-blur-md` | `bg-[#f8f4ed]` |
| `app/components/settings/Tablist/mobile.tsx:19` | `bg-white/85 backdrop-blur-md` | `bg-white` |
| `app/components/page-tabs/MobilePageTabs.tsx:19` | `bg-white/85 backdrop-blur-md` | `bg-white` |
| `app/components/receipt_issue/sections/PlaceholderSection.tsx:22` | `bg-white/85 backdrop-blur-md` | `bg-white` |

The new opening-balance screens (`app/components/settings/sections/opening/`)
had no blur on 2026-12-10. Check them, and anything added after this date,
with the same grep.

Notes:

- These are one-class edits inside `className` strings. No component logic
  changes, so the React Compiler is unaffected.
- `Card` (`ui/card.tsx`) already has `bg-card` (white) and `shadow-sm`; the
  override `bg-white` is harmless. Don't edit `ui/card.tsx`.
- If a reviewer can see any difference on screen, the surface was not on white:
  replace the translucent colour with the opaque colour it shows instead of
  putting the blur back.

### 4.3 Alternatives considered (and why step 1 is preferred)

- **Lite mode only, keeping card blur for strong PCs** (§5 without step 1).
  It works, but it keeps an effect nobody can see. Detection also needs a few
  janky scrolls before it switches, and a medium iGPU could sit just above the
  threshold and stay slightly janky. Use Lite mode as the safety net, not as
  the fix.
- **A smaller blur radius.** Measured: the PageHeader at 4 px and at 12 px cost
  the same. The cost comes from the blurred **area** being redrawn every
  frame, not the radius.
- **`will-change`, `transform: translateZ(0)`, `contain: paint`.** These make
  layers, but a moving `backdrop-filter` still has to re-read and re-blur
  what is behind it on every frame. Extra layers also use more GPU memory,
  which is scarce on an integrated GPU.
- **A fake glass texture** (a pre-blurred background image). It only makes
  sense when there is something behind the card to show. Here the page is
  plain white.
- **If a visible frosted-glass card is wanted later** (for example over a
  stone-texture background), keep the blurred element fixed or small, or show
  it only without `[data-perf='lite']`, and measure it with §7.2.

### 4.4 Keep it fixed: add a project rule

Add this to the **Styling** section of `CLAUDE.md`, so later work doesn't bring
the cost back:

> `backdrop-blur` / `backdrop-filter` only on `ui/PageHeader.tsx` (the fixed
> glass header) and the shadcn overlays. Never on cards, lists or anything
> inside a scroll box: on PCs without a graphics card every blurred card is
> redrawn on each scrolled frame (measured: about 40 fps → 200 fps in software
> rendering when card blur is removed). On the white page use opaque
> `bg-white`. See `docs/low-end-gpu-performance.md`.

---

## 5. The fix, step 2 (recommended): Lite mode as a safety net

Step 1 is enough for everything measured. Lite mode guards against what wasn't
measured: very weak or broken GPU drivers, 4K screens on an integrated GPU,
remote-desktop sessions (which often render in software), and future features
that bring blur or heavy effects back. It has three parts: a CSS switch, a
device setting, and automatic detection.

### 5.1 CSS: one attribute turns effects off

When `<html data-perf="lite">` is set, every `backdrop-filter` in the app is off
and the glass header becomes opaque. Add to `app/app.css` (Tailwind v4,
CSS-only config):

```css
/* Lite mode (docs/low-end-gpu-performance.md): set on <html> for weak GPUs. */
@custom-variant lite (&:where([data-perf='lite'], [data-perf='lite'] *));

html[data-perf='lite'] *,
html[data-perf='lite'] *::before,
html[data-perf='lite'] *::after {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
```

- The global rule is on purpose: it also covers the shadcn overlays and any
  blur added later, without touching each component. `!important` is needed
  because Tailwind utilities come later in the cascade.
- The `lite:` variant lets a component choose its lite look. Use it on the
  glass header so it doesn't turn see-through without the blur:
  `app/components/ui/PageHeader.tsx`: add `lite:bg-white` to the header's
  `className` (next to `bg-white/75 backdrop-blur-md`).
- Don't remove shadows or gradients in lite mode: they were measured and cost
  nothing.

### 5.2 Motion: respect the OS setting, and switch it off in lite mode

Tab switching wasn't GPU-bound, but people on weak PCs often set "reduce
motion", and an animation that waits on a slow frame feels worse there.

- In `app/root.tsx`, wrap the app's content (`<Header/>`, the `MainWrapper`
  and the `Toaster`) in `motion/react`'s `<MotionConfig reducedMotion="user">`.
  Motion then skips transform animations when the OS asks for reduced motion.
  `ChequeTimeline.tsx` already does this locally; the root one covers
  `AnimatedSections` and `routes/settings/index.tsx` too.
- In `app/components/page-tabs/AnimatedSections.tsx` (and the copy of the same
  animation in `app/routes/settings/index.tsx`), use
  `transition={lite ? { duration: 0 } : TRANSITION}`, where `lite` comes from
  the perf store below. Keep the hooks unconditional, as the React Compiler
  requires.
- CSS animations from `tw-animate-css` (`animate-in`, `slide-in-*`) already
  carry `motion-reduce:animate-none` in most places. Add it where a new one
  lacks it.

### 5.3 The setting: a small device-local store

The choice belongs to the device, not to the company's data, so it lives in
`localStorage`, not in the settings store (which will move to the backend).

New file `app/store/perf/usePerfStore.ts`:

```ts
import { create } from 'zustand';

// 'auto' follows detection; 'lite' and 'full' are the user's own choice.
export type PerfSetting = 'auto' | 'lite' | 'full';

const SETTING_KEY = 'rockfact.perf';
// 'lite' once detection decided this device is slow. Never cleared by itself.
const DETECTED_KEY = 'rockfact.perf.detected';

interface PerfState {
  setting: PerfSetting;
  detectedLite: boolean;
  lite: boolean; // the effective mode
  hydrate: () => void;
  setSetting: (setting: PerfSetting) => void;
  markDetectedLite: () => void;
}

const effective = (setting: PerfSetting, detected: boolean): boolean =>
  setting === 'lite' || (setting === 'auto' && detected);

const apply = (lite: boolean): void => {
  if (lite) document.documentElement.dataset.perf = 'lite';
  else delete document.documentElement.dataset.perf;
};

export const usePerfStore = create<PerfState>((set, get) => ({
  // SSR renders the full look; hydrate() reads the device's choice.
  setting: 'auto',
  detectedLite: false,
  lite: false,
  hydrate: () => {
    const stored = localStorage.getItem(SETTING_KEY);
    const setting: PerfSetting =
      stored === 'lite' || stored === 'full' ? stored : 'auto';
    const detectedLite = localStorage.getItem(DETECTED_KEY) === 'lite';
    const lite = effective(setting, detectedLite);
    apply(lite);
    set({ setting, detectedLite, lite });
  },
  setSetting: (setting) => {
    localStorage.setItem(SETTING_KEY, setting);
    const lite = effective(setting, get().detectedLite);
    apply(lite);
    set({ setting, lite });
  },
  markDetectedLite: () => {
    localStorage.setItem(DETECTED_KEY, 'lite');
    const lite = effective(get().setting, true);
    apply(lite);
    set({ detectedLite: true, lite });
  },
}));
```

Wrap `localStorage` access in `try/catch` if private browsing modes must be
supported.

**No flash on load.** SSR is on, so the server always renders the full look.
To apply lite mode before the first paint, put a tiny inline script in the
`<head>` of `Layout` in `app/root.tsx`, and add `suppressHydrationWarning` to
`<html>` (the script adds an attribute React didn't render):

```tsx
const PERF_BOOT = `try{var s=localStorage.getItem('rockfact.perf'),d=localStorage.getItem('rockfact.perf.detected');if(s==='lite'||(s!=='full'&&d==='lite'))document.documentElement.dataset.perf='lite'}catch(e){}`;

<html lang="en" suppressHydrationWarning>
  <head>
    …
    <script dangerouslySetInnerHTML={{ __html: PERF_BOOT }} />
  </head>
```

Keep the keys in the script and in the store the same (export them as
constants and build the string from them).

### 5.4 Automatic detection

Two signals, both cheap. A device found slow is remembered (`DETECTED_KEY`),
so it is decided once, not on every visit.

1. **Software renderer (instant, at start-up).** When Chrome has no usable GPU,
   WebGL reports a software renderer. Measured on this PC: with the GPU on it
   reports `ANGLE (NVIDIA, NVIDIA GeForce RTX 3080 … Direct3D11)`; with
   `--disable-gpu` it reports `ANGLE (Google, Vulkan 1.3.0 (SwiftShader
   Device (Subzero)…), SwiftShader driver)`.

   ```ts
   // app/lib/perf.ts
   export function hasSoftwareRenderer(): boolean {
     try {
       const gl = document.createElement('canvas').getContext('webgl');
       if (!gl) return false; // WebGL blocked: unknown, let the frame test decide
       const info = gl.getExtension('WEBGL_debug_renderer_info');
       const renderer = info
         ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
         : '';
       gl.getExtension('WEBGL_lose_context')?.loseContext();
       return /swiftshader|llvmpipe|softpipe|basic render|software/i.test(
         renderer
       );
     } catch {
       return false;
     }
   }
   ```

   Don't treat "Intel" or "AMD" in the renderer string as slow: many integrated
   GPUs (Iris Xe, Radeon 680M) handle the app well after step 1. Let the frame
   test decide for them.

2. **Frame-time sampling during real scrolls (adaptive).** This measures the
   user's actual machine and screen. It watches the first few real scrolls and
   decides from the frame intervals, the same measurement used for this
   document.

   ```ts
   // app/lib/perf.ts
   // Calls onSlow once if two scroll sessions out of the first six are janky:
   // median frame > 22 ms, or more than 25% of frames over 25 ms.
   export function watchScrollSmoothness(onSlow: () => void): () => void {
     let frames: number[] = [];
     let last = 0;
     let raf = 0;
     let idle = 0;
     let scrolling = false;
     let sessions = 0;
     let slow = 0;

     const tick = (t: number) => {
       if (last) frames.push(t - last);
       last = t;
       if (scrolling) raf = requestAnimationFrame(tick);
     };
     const endSession = () => {
       scrolling = false;
       cancelAnimationFrame(raf);
       if (frames.length >= 20) {
         sessions++;
         const sorted = [...frames].sort((a, b) => a - b);
         const median = sorted[sorted.length >> 1];
         const janky = frames.filter((f) => f > 25).length / frames.length;
         if (median > 22 || janky > 0.25) slow++;
       }
       frames = [];
       if (slow >= 2) {
         stop();
         onSlow();
       } else if (sessions >= 6) stop();
     };
     const onScroll = () => {
       if (!scrolling) {
         scrolling = true;
         last = 0;
         raf = requestAnimationFrame(tick);
       }
       clearTimeout(idle);
       idle = window.setTimeout(endSession, 150);
     };
     // Scroll events don't bubble; a capturing listener on document still
     // sees every scroll box's scroll.
     document.addEventListener('scroll', onScroll, {
       capture: true,
       passive: true,
     });
     function stop() {
       document.removeEventListener('scroll', onScroll, { capture: true });
       clearTimeout(idle);
       cancelAnimationFrame(raf);
     }
     return stop;
   }
   ```

   Why these thresholds: on this app, software rendering gave a median frame of
   20–25 ms and 13–92% of frames over 25 ms. A healthy 60 Hz machine has a
   median of 16.7 ms and almost no frames over 25 ms. Only skip a session with
   fewer than 20 frames (a short flick).

**Wire it up** with one small client component rendered once in `App`
(`app/root.tsx`), for example `app/components/PerfMode.tsx` (default export, so
add a re-export line to `.design-sync/default-exports.ts` as `CLAUDE.md`
requires):

```tsx
import { useEffect } from 'react';
import { usePerfStore } from '~/store/perf/usePerfStore';
import { hasSoftwareRenderer, watchScrollSmoothness } from '~/lib/perf';

export default function PerfMode(): null {
  const hydrate = usePerfStore((s) => s.hydrate);
  const markDetectedLite = usePerfStore((s) => s.markDetectedLite);

  useEffect(() => {
    hydrate();
    const { setting, detectedLite } = usePerfStore.getState();
    if (setting !== 'auto' || detectedLite) return;
    if (hasSoftwareRenderer()) {
      markDetectedLite();
      return;
    }
    return watchScrollSmoothness(markDetectedLite);
  }, [hydrate, markDetectedLite]);

  return null;
}
```

Not used on purpose: `navigator.hardwareConcurrency` and `deviceMemory`. The
measurements show CPU speed doesn't matter here (4× CPU throttling changed
nothing), so a core count would only guess wrong.

### 5.5 The manual switch in Settings

`app/components/settings/common.tsx` already has a commented-out section
`{ id: 'appearance', title: 'ظاهر برنامه', … }`, and `settings/types.ts` keeps
an `// Appearance` block. Use it:

- Un-comment the `appearance` entry in `SETTINGS_SECTIONS`, and add
  `appearance: () => <AppearanceSection />` to `SECTION_COMPONENTS` in
  `app/routes/settings/index.tsx`.
- New `app/components/settings/sections/AppearanceSection.tsx`, built like the
  other sections (the same section card from `settings/common.tsx`), with one
  field, «حالت نمایش سبک», using the existing
  `ui/segmented-control.tsx` `SegmentedControl` with three options:
  «خودکار» (`auto`), «سبک» (`lite`), «کامل» (`full`).
  - It reads and writes `usePerfStore` directly (`setting`, `setSetting`), not
    the settings form's `SettingsSetter`: it applies at once, belongs to this
    device and needs no «ذخیره».
  - Below it, one hint line: «برای کامپیوترهای بدون کارت گرافیک. جلوه‌های شیشه‌ای
    خاموش می‌شوند و برنامه روان‌تر اجرا می‌شود.». When `setting === 'auto'`,
    add the state: «این دستگاه: حالت سبک (خودکار)» or «این دستگاه: کامل».
- Keep the usual project rules: `dir="rtl"`, `hover:cursor-pointer` on
  clickable controls, Persian digits.

---

## 6. Not GPU, but noticed: tab switches under a slow CPU

With 4× CPU throttling (the GPU on or off), switching tabs had one or two long
frames of 60–350 ms (worst: the accounting «چک‌ها» tab, 344 ms of
long-animation-frame time). This is React rendering the new tab's section on
the main thread, measured on the **dev** server, which is several times slower
than a production build. It isn't part of this fix. If it matters later,
measure it again on `yarn build && yarn start` before changing anything.
Mounting the new section while the old one fades out
(`AnimatePresence mode="wait"` waits for the exit first) is the first thing to
look at.

---

## 7. How to verify

### 7.1 By hand (any machine)

1. Chrome → `chrome://gpu` on the target PC: "Compositing: Hardware
   accelerated" vs "Software only" tells you what you're testing.
2. Worst-case simulation on a developer PC: close Chrome completely and start
   it with the GPU off:

   ```powershell
   & "C:\Program Files\Google\Chrome\Application\chrome.exe" --disable-gpu --user-data-dir="$env:TEMP\chrome-nogpu" http://localhost:5173/warehouse
   ```

3. DevTools → **Rendering** → turn on **Frame Rendering Stats**, then scroll the
   warehouse list, the invoice list, customers and settings. Before step 1 the
   meter shows about 40 fps with many dropped frames; after it, the meter stays
   at the top.
4. DevTools → **Performance** → CPU: 4× slowdown, record 5 s of scrolling.
   Frames should be green with no long red stretches.
5. Lite mode: in DevTools Console run
   `document.documentElement.dataset.perf = 'lite'`. Then
   `[...document.querySelectorAll('*')].filter(e => getComputedStyle(e).backdropFilter !== 'none').length`
   must print `0`, and the PageHeader must look opaque white.

### 7.2 Automated (the script used for this document)

The measurements came from a `playwright-core` script run from a scratch
folder (never install it into the project; see
`.claude/memory/browser-testing.md`). Its core, to re-create it:

```js
// npm i playwright-core   (in a scratch folder, not the project)
const { chromium } = require('playwright-core');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

async function scrollFps(page, cdp) {
  // the page's own scroll box (the routes scroll an inner div, not the window)
  const box = await page.evaluate(() => {
    const el = [...document.querySelectorAll('*')]
      .filter((e) => /(auto|scroll)/.test(getComputedStyle(e).overflowY)
        && e.scrollHeight > e.clientHeight + 50)
      .sort((a, b) => b.clientHeight * b.clientWidth - a.clientHeight * a.clientWidth)[0];
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2,
             range: el.scrollHeight - el.clientHeight };
  });
  await page.mouse.move(box.x, box.y);
  await page.evaluate(() => {
    window.__t = []; window.__rec = true;
    const tick = (t) => { __t.push(t); if (__rec) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  const end = Date.now() + 5000;
  for (let dir = -1; Date.now() < end; dir = -dir) {
    await cdp.send('Input.synthesizeScrollGesture', {
      x: Math.round(box.x), y: Math.round(box.y),
      yDistance: dir * Math.min(box.range, 2500), speed: 1500,
      gestureSourceType: 'mouse', preventFling: true,
    });
  }
  const t = await page.evaluate(() => ((window.__rec = false), window.__t));
  const iv = t.slice(1).map((x, i) => x - t[i]).sort((a, b) => a - b);
  return {
    fps: +((iv.length / (t.at(-1) - t[0])) * 1000).toFixed(1),
    p50: iv[iv.length >> 1],
    over25: +((iv.filter((x) => x > 25).length / iv.length) * 100).toFixed(1),
  };
}

(async () => {
  const browser = await chromium.launch({
    executablePath: CHROME,
    headless: false, // headed: the real compositor must run
    args: ['--disable-gpu', // remove this line for the GPU baseline
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
      '--disable-features=CalculateNativeWinOcclusion'],
  });
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 860 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  for (const path of ['/issue_receipt', '/warehouse',
    '/customer_registration', '/accounting', '/settings']) {
    await page.goto('http://localhost:5173' + path);
    await page.waitForLoadState('networkidle');
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    console.log(path, await scrollFps(page, cdp));
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  }
  await browser.close();
})();
```

To fill the lists the way this document did, seed the stores from the page
before measuring, through the dev server's own modules, e.g.
`await import('/app/store/customers/useCustomers.ts')` and
`useCustomersStore.setState({ customers: [...] })` with 60 customers (and the
invoice list through `/app/store/invoices/useInvoicesStore.ts`). To compare
with and without a change without editing code, inject CSS with
`page.addStyleTag({ content: '*{backdrop-filter:none!important}' })`.

### 7.3 Acceptance criteria

Measured as in §7.2: software rendering (`--disable-gpu`), 4× CPU throttling,
1440×860 at scale 1, 5 s of scrolling on each of the invoice draft, invoice
list (60 invoices), warehouse, customers (60 extra), accounting overview and
settings:

| Check | Before | Must reach |
|---|---|---|
| Step 1 (normal mode), every page | ~40 fps, p50 20–25 ms, 13–32% of frames > 25 ms | p50 ≤ 16.7 ms and ≤ 2% of frames > 25 ms (measured with the same CSS injected: 198–200 fps, p50 5 ms, 0%) |
| Lite mode, every page | — | p50 ≤ 16.7 ms, 0% of frames > 25 ms, and no element with a computed `backdrop-filter` |
| GPU baseline (no `--disable-gpu`) | 141–144 fps on a 144 Hz screen | Unchanged |
| Look in normal mode | — | Screenshots before and after step 1 differ only inside text glyphs (sharper ClearType text); the PageHeader still shows content blurred under it |
| Auto detection | — | With `--disable-gpu` and a fresh profile, `<html>` gets `data-perf="lite"` on the first load (software renderer). With the GPU on, it stays off after six normal scrolls |
| Manual switch | — | «سبک» turns lite on at once and survives a reload with no flash of the glass header; «کامل» turns it off even on a detected device |
| `yarn typecheck` | passes | passes |

Then, if possible, try it on one real office PC with only integrated graphics.
That is the case this document is about, and SwiftShader is only a stand-in for
it.

---

## 8. Order of work

1. **Step 1** (§4): the class edits, the `grep` check, and the `CLAUDE.md`
   rule. Measure (§7.3, first row). This is the actual fix.
2. **Lite mode CSS** (§5.1) and **MotionConfig** (§5.2): small, no UI.
3. **Perf store, boot script, detection** (§5.3–5.4).
4. **Settings switch** (§5.5).
5. Verify everything in §7.3, run `yarn typecheck`, and run
   `graphify update .` (the project rule after code changes).

The user reviews every diff before it is written
(`.claude/memory/review-diffs-before-writing.md`), so show each step's diff and
wait for approval.
