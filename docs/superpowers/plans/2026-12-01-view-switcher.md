# View Switcher Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** A page-corner switcher between Template Sheet, Finished Drawing and (coming soon) Over-Engineered.
**Architecture:** `App` holds the view; `Finished` and `Template` mount one at a time. The turn is a View Transition with the old page clipped at a fold line and the curled sheet drawn on a canvas.
**Spec:** `docs/superpowers/specs/2026-12-01-view-switcher-design.md`
**Constraints:** no new dependencies; sub-headers verbatim; `?view=template`; instant swap without View Transitions or with reduced motion.
**Review focus:** switching back to Finished leaves ScrollTrigger/Lenis working; double click mid-turn; Back button; narrow screens; corner button covering page content.

- [ ] **1. Shared content.** Move copy from the sheet components into `src/lib/data.js`. Check: Finished's section text is identical before and after.
- [ ] **2. Curl.** `src/lib/curl.js`: `clipHalf(poly, d, c, keepBelow)`, `curlPoint(P, C, d, p, r)`, `pageTurn(apply, paperColour)`. Check: `node scripts/curl.check.mjs`.
- [ ] **3. Views.** `src/Finished.jsx` (today's App body), `src/template/Template.jsx` + `template.css`, `src/components/Switcher.jsx`, `src/App.jsx`.
- [ ] **4. Verify.** `npm run build`, then drive Edge: switch both ways, mid-turn screenshots, mobile width, console errors.
