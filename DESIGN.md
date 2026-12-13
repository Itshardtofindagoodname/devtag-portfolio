# Design system

**World.** A print shop's proof run. Three plates (blue, orange, ink) on paper; the work is shown as real captures printed in two inks that develop into full colour on hover.

**Inks (the only colours).** paper `#eef5ff`, blue `#1b3894`, orange `#ff9f1c`, ink `#0b1f5c`. Tints come from `color-mix` of these four. Orange is never body text on paper (1.9:1); it is a plate, a bar or a shadow.

**Type.** Fraunces (display; weights 800 and 600; optical size follows the size) and Instrument Sans (body, 400; buttons 600). JetBrains Mono only for code. Three weights across the page: 400, 600, 800.

**Signature.** The halftone dt mark (canvas, blooms on load, swells under the pointer) and the plate: a heading's orange shadow offset by 0.045em, as if one plate printed a hair out of register.

**Layout.** Left-aligned stage, one container (1320px, gutters grow), one column gap (`--gap`), one section per screen. The work is a single pinned stack (one scroll moment); a second moment is the word-by-word statement.

**Motion.** GSAP. Hero entrance once on load; the statement inks in as it is read; the proofs wipe up; bars fill at their measured speed (Pry's are real time). Hover: buttons step 2px, links draw an underline, captures develop and zoom 1.02 inside their frame. Reduced motion: no pin, no scrub, final states.

**Never.** A custom cursor, a pointer-following glow, 3D, grid-paper or drafting vocabulary, drawn illustrations of the products, invented numbers, names or handles from the old GitHub account, titles from the Tornedo captures.
