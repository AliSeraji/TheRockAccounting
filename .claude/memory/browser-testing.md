---
name: browser-testing
description: How to click through the app headlessly on the desktop PC (playwright-core in the scratchpad + installed Chrome), first used 2026-12-01
metadata:
  type: reference
---

The project has no browser test library, but UI behaviour can be checked headlessly on the desktop PC:
- Chrome is at `C:/Program Files/Google/Chrome/Application/chrome.exe`.
- Install `playwright-core` into a scratchpad folder (never into the project) and launch with `chromium.launch({ executablePath: <Chrome>, headless: true })`. Use `isMobile: true, hasTouch: true` and `.tap()` for phone checks.
- Start `yarn dev --port 5191` from PowerShell at `E:\therock\TheRockAccounting` (Git Bash paths break it; see [[accounting-design]]), and stop it afterwards by the port's owning process.
- To prove a fix, run the same steps with the fix undone (e.g. `page.addStyleTag` overriding the new CSS, or `page.addInitScript` patching it out) and show they fail.
- **Finger swipes:** CDP `Input.synthesizeScrollGesture` sends no `touchmove` to the page, so it can't show touch bugs. Send `Input.dispatchTouchEvent` touchStart, ~12 touchMoves 16 ms apart, then touchEnd; calibrate on a plain scrollable box first.
- **On phones use `.tap()`, not `.click()`.** And a React Aria suggestion list closes by design when its field's scroll container scrolls (e.g. the browser scrolling the focused field into view), so a test that opens the list and then something scrolls will see it vanish. That's not the bug under test.

First used for the bank dropdown in the new-account dialog (2026-12-01). React Aria popovers are portalled to `<body>`, outside the Radix modal dialog, which caused two bugs: Radix sets `pointer-events: none` on `<body>` (fixed by `pointer-events-auto` in `ui/popover.tsx`), and Radix's scroll lock cancels wheel/touchmove from outside the dialog (fixed in `SuggestInput` by stopping those events at the list).

**Why:** many accounting steps were marked "not browser-tested"; this closes that gap without adding a dependency to the project.
**How to apply:** when a change is about clicking, tapping, focus or layout, run a short headless check like this before calling it verified.
