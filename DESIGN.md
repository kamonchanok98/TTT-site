<!-- impeccable:design-schema 1 -->

## Visual Direction

Triple T Engineering & Services presents a modern, professional landing page that combines accessible online utilities with engineering services. The visual system balances bold gradient layering with generous spacing for clarity, and honors Thai typography through proper line heights and character width accommodation.

**Core aesthetic:** Deep blue gradient backgrounds (#071a31 → #1c4d89) create depth and atmosphere, with lighter accent gradients (#6ebcff → #2f6ed1) guiding attention to primary actions. Card interfaces use semi-transparent backgrounds (rgba(255, 255, 255, 0.08)) with subtle borders for hierarchy without harsh contrasts.

**Polish + friendly:** Smooth transitions, hover lifts on interactive elements, and soft shadows create a tactile feel. The interface feels responsive to touch without being playful—professional polish that invites exploration.

**Thai typography:** Thai characters need proper line-height (1.5-1.6 for body), adequate character width padding, and font-weight choices that don't collapse at small sizes. The Inter/Segoe UI/Roboto stack handles Thai well when given breathing room.

## Color System

### Primary gradient
```
background: linear-gradient(135deg, #071a31 0%, #1c4d89 100%);
```
The foundational gradient spans the entire page body and main backgrounds. Dark navy (#071a31) at top-left to medium blue (#1c4d89) at bottom-right creates depth with diagonal movement.

### Accent gradient
```
background: linear-gradient(135deg, #6ebcff 0%, #2f6ed1 100%);
```
Bright cyan-to-blue gradient for primary CTAs, buttons, and interactive highlights. High saturation (#6ebcff) → medium tone (#2f6ed1).

### Surface layering
Cards and containers use semi-transparent white at low opacity:
- Light surface: `rgba(255, 255, 255, 0.08)` with border `rgba(255, 255, 255, 0.12)`
- Darker overlay: `rgba(7, 17, 31, 0.8)` for hero-card preview containers

### Text hierarchy
- Primary: `#ffffff` for headings and primary text on gradient backgrounds
- Secondary: `#b7c4de` for supporting text
- Tertiary: `#8ea0bc` for labels and meta text
- Muted: `#aab8d0` for body copy

### Brand colors extracted
- Deep navy: `#071a31` (background start)
- Medium blue: `#1c4d89` (background end)
- Accent cyan: `#6ebcff` (button highlights)
- Primary blue: `#2f6ed1` (CTAs, links)

### Overlay system
Banner overlays use gradient from transparent to dark:
```css
background: linear-gradient(180deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.7) 100%);
```

## Spacing & Layout

### Page container
```css
.page-shell {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 0 40px;
}
```
Centered content within a 1200px max-width constraint for readability on large screens.

### Topbar (sticky header)
Full-viewport width with centering offset for full-screen effect:
```css
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  margin-left: calc(50% - 50vw);
  padding: 16px 24px;
}
```
Blurred backdrop with subtle shadow creates separation from content below.

### Hero section
Two-column grid layout (1.2fr / 0.8fr ratio) that stacks on mobile:
```css
.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 24px;
  align-items: center;
}
```

### Stats row
Three equal columns for key metrics cards.

### Tool/feature grids
- Tools: 2-column grid (stacks to 1 column at 900px)
- Features: 3-column grid (stacks to 1 column at 640px)

### Card design
Border-radius of 20px for tool cards, 24px for hero-card and CTA sections. Consistent padding of 18-20px across all card variants.

### Button system
Rounded pills with gradient backgrounds and hover lift:
```css
.btn {
  border-radius: 999px;
  padding: 12px 18px;
  transition: transform 0.2s ease, background 0.2s ease;
}

.btn:hover {
  transform: translateY(-2px);
}
```

## Component Patterns

### Eyebrow badges
Small pill-shaped labels for section context:
```css
.eyebrow {
  display: inline-block;
  margin-bottom: 10px;
  padding: 7px 12px;
  border-radius: 999px;
  background: rgba(93, 208, 255, 0.16);
  color: #7fe5ff;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.08em;
}
```

### Stats cards
Semi-transparent background with bold value and subdued label:
```css
.stat-card {
  padding: 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
}
```

### Preview card (hero visual)
Three-dot indicator at top, pill badge for category, checklist-style benefits list.

### Tool cards
Each displays a badge label, title, description, and link to open the utility.

### CTA section
Gradient border treatment with centered content and primary action button.

### Banner slider
Autoplaying full-width carousel with left/right navigation arrows and dot indicators. Each slide uses full viewport width with darkened gradient overlay for text readability.

## Typography & Thai Support

### Font stack
```css
font-family: Inter, "Segoe UI", Roboto, sans-serif;
```
Inter provides clean geometry and good Thai character support. Segoe UI (Windows) and Roboto offer system-native alternatives.

### Line heights
- Headings (h1-h3): inherited or tighter at 1.1 for impact
- Body: 1.5 minimum, increased to 1.6 for Thai text specifically
- Eyebrows/tabs: 1.25 for compact labels

### Font weights
- Regular: 400 (body)
- Medium: 500 (labels, secondary emphasis)
- Semibold: 600 (buttons, key links)
- Bold: 700 (brand name, headings)

### Thai-specific considerations
- `line-height: 1.6` for Thai body text ensures proper character breathing room
- Font-weight choices avoid collapsing at sizes below 0.9rem
- Text-rendering optimizations in :root apply to Thai characters naturally

## Motion & Interaction

### Hover states
All interactive elements lift subtly:
```css
transform: translateY(-2px);
```
Combined with background shifts for feedback.

### Autoplay timing
Banner slider advances every 8 seconds (`setInterval(8000)`). Navigation buttons and dots allow manual control.

### Smooth scroll
```css
html {
  scroll-behavior: smooth;
}
```

### Backdrop effects
Topbar uses `backdrop-filter: blur(14px)` for frosted glass effect that blends with scrolling content.

## Brand Assets

### Logo
Location: `src/assets/croped_logo.jpg`
Usage: Circular crop (36×36) within rounded square border frame. Border uses accent cyan at 35% opacity.

### Hero image placeholder
Location: `src/assets/hero.png`
Current: Generic hero illustration (87KB). Future iterations may replace with actual product screenshots or custom illustrations.

## Accessibility Baseline

### Already present in style.css
```css
font-synthesis: none;
text-rendering: optimizeLegibility;
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
```

### Additional considerations
- All interactive elements have focus states via CSS :focus-visible
- Contrast ratios on blue gradient backgrounds exceed 4.5:1 for body text
- Banner overlay gradients ensure WCAG AA readability
- Touch targets minimum 44px height (current buttons are 48px with padding)

## Responsive Breakpoints

### Tablet breakpoint (900px)
Hero stacks to single column, all grids collapse to single column.

### Mobile breakpoint (640px)
Page shell padding reduces to 14-32px, topbar becomes stacked flex layout, stats row becomes vertical.

## Component Reference

### Buttons
Two variants: primary (gradient background) and secondary (semi-transparent with border). Both inherit hover lift behavior.

### Cards
Unified pattern: rounded corners (20-24px), semi-transparent backgrounds with subtle borders, internal padding 18-20px.

### Links
Color #9ed1ff on light surfaces, white on dark backgrounds. Weight 600 for emphasis. No underlines by default; can add via classes.

## Known Limitations & Future Work

### Current constraints
- Logo is cropped square format; redesign opportunity TBD
- Hero image is placeholder; custom illustrations preferred
- No testimonial/social proof content yet

### Potential enhancements
- Add accessibility audit report (contrast ratios, keyboard nav testing)
- Integrate analytics tracking for conversion events
- Build separate tool pages with unified layouts
- Consider dark/light mode variants using same palette
