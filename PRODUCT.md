# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vue 3, TypeScript, Vite. Greenfield: existing Vue project scaffolding from July 2025.

## Users

**Primary:** Prospective clients seeking engineering consulting, custom development, or technical solutions from Triple T Engineering & Services.

**Secondary:** Regular people who need quick online utilities (text cleaner, unit converter, QR generator, color picker) without installation.

## Product Purpose

Landing page that presents Triple T Engineering & Services as a capable engineering partner while providing free, accessible online tools. Success means: engaging visitors, converting prospects to leads, and helping casual users find useful utilities quickly.

## Positioning

Simple and fast — no installation needed, immediate access to both professional services and practical utilities. A modern web interface that works in any browser without setup.

## Operating Context

- Development server: `npm run dev` (Vite dev server)
- Production build: `npm run build`
- Preview production: `npm run preview`
- Deploy target: TBD

## Capabilities and Constraints

**Confirmed capabilities:**
- Hero section with autoplay banner slider
- Featured utilities cards grid
- Three-step workflow explanation
- Responsive design (mobile-first approach)

**Technical constraints:**
- Vue 3, TypeScript, Vite stack only
- Single-page landing format; backend integration TBD per README note

**Decided but undocumented:**
- Thai language for all copy
- Must preserve existing croped_logo.jpg and brand color scheme (blue gradient from #071a31 to #1c4d89)
- Product principles pending: define 3-5 strategic principles once confirmed

## Brand Commitments

**Name:** Triple T Engineering & Services

**Logo:** src/assets/croped_logo.jpg (currently cropped/square; future redesign TBD)

**Color scheme:** Blue gradient theme (#071a31, #1c4d89) with lighter accents (#6ebcff, #2f6ed1). Gradient backgrounds are a consistent design choice.

**Typography:** Inter, Segoe UI, Roboto stack (from :root font-family in style.css)

**Voice:** Professional yet accessible; technical but approachable. Thai language for copy.

**Brand commitments confirmed:**
- Existing logo must be preserved
- Brand color scheme (blue gradient) is the foundation
- Thai language content is required
- Simple and fast UX principle applies to all interactions

## Evidence on Hand

**Assets:**
- src/assets/croped_logo.jpg — Company logo (83KB, cropped/square format)
- src/assets/hero.png — Hero banner image placeholder

**Absences to note:**
- No testimonial content yet
- No case studies or portfolio pieces documented
- No press kit or media assets
- Legal proof (privacy policy, terms) TBD

## Accessibility & Inclusion

Known accessibility signals from style.css:
- `font-synthesis: none` in :root
- `text-rendering: optimizeLegibility`
- `-webkit-font-smoothing: antialiased`
- `-moz-osx-font-smoothing: grayscale`

Product-specific requirements TBD.
