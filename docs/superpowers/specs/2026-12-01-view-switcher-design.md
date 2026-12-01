# Three versions of the site, switched by a page flip

**Intent.** Let a visitor choose how to read the portfolio: quickly and plainly, as it is today, or (later) in 3D.

**Parts**
- Folded corner at the top right. Opens a full-screen chooser:
  - Template Sheet: "Something if you wanna know me quick without much animations and designs"
  - Finished Drawing (default, today's site): "Something I really love to do, 2d designs with interesting and unique typography and animations"
  - Over-Engineered (disabled, "Coming soon"): "Well, a bit of 3d never hurts"
- Template Sheet: black-and-white, Notion-like single column with all content; a sticky line drawing on one side that changes per section. No dock, terminal, palette, custom cursor or smooth scroll.
- `?view=template` is a shareable link. Both versions read their text from the same source.
- The flip is a full-screen page turn from the top-right corner, as realistic as possible.

**Non-goals.** Over-Engineered itself; drag-to-peel.

**Approaches for the flip**
1. Flat diagonal fold in CSS: tiny, but paper does not bend.
2. Page-flip library: made for book pages, fragile around long scrolling content.
3. WebGL curl with the page captured as a texture: heavy, needs DOM screenshots.
4. **Chosen:** View Transition snapshots for the two pages, plus a canvas that draws the curled sheet with cylinder geometry. Only the sheet's back (and a narrow rolled strip) is drawn, so no screenshot is needed. Limit: that rolled strip shows blank paper, not text. Browsers without View Transitions, and reduced motion, swap instantly.
