# Quality Gates (Impeccable Standard)

## Typography
- Thai body text: `line-height: 1.6` minimum
- Font weights >= 400 for Thai characters < 0.9rem avoided
- Inter/Segoe UI/Roboto stack enforced across all surfaces

## Gradient usage
- Primary background: `#071a31` → `#1c4d89` (135deg)
- Accent CTAs: `#6ebcff` → `#2f6ed1` (135deg)
- Never hardcode colors outside brand palette

## Thai text rendering
- No truncation of multi-byte characters
- Line breaks allowed on syllable boundaries
- Word spacing respects `text-rendering: optimizeLegibility`
