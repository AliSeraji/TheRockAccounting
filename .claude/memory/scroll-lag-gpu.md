---
name: scroll-lag-gpu
description: Scroll lag in Chrome/Edge (smooth in Brave) on the user's laptop was Windows running Chrome on the Intel iGPU; fixed by setting Chrome to the RTX 4060. Not an app bug
metadata:
  type: reference
---

On 2026-11-26 the user reported lag on the laptop: scrolling was laggy in Chrome, a bit in Edge, and smooth in Brave.

**Cause:** `chrome://gpu` showed the Intel UHD as `*ACTIVE*` while the RTX 4060 sat unused, on a 240 Hz display at 1.5× scale with Skia Graphite. The app's `backdrop-blur` layers blur again on every scrolled frame, and the integrated GPU couldn't keep up.

**Fix:** in Windows Settings → System → Display → Graphics, set Chrome to "High performance (NVIDIA)". This solved it ("fix one did the job").

**Measured during the investigation:**
- The app code was ruled out with headless Chrome: 0 idle re-renders, about 240 fps scrolling, and the same tab-switch timing before and after Phase 1.
- The React Compiler compiles the `page-tabs/` files (`_c(n)` slots in the dev server's output), so the dropped manual `memo` isn't a problem.

**How to apply:** if lag returns on any machine, check `chrome://gpu` and the Windows per-app GPU setting before profiling code. An optional, not-yet-approved app-side cut is to remove `backdrop-blur` from cards that are `bg-white/90`, where the blur is barely visible. Ask before doing it.
