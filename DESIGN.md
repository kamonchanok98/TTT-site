# Design System - Triple T Engineering & Services

## Overview
Aesthetic direction and component guidelines for the Triple T engineering landing site, adapting modern SaaS patterns from reference sites (like HUDA).

---

## Color Tokens (from cropped_logo)

### Primary Brand Blue
Based on logo analysis:
- **Primary Dark Blue**: `#1E40AF` (deep corporate blue - logo dark blue)
- **Primary Medium Blue**: `#3B82F6` (vibrant mid-tone)
- **Primary Light Blue**: `#60A5FA` (soft accent)
- **Accent Cyan**: `#22D3EE` (for highlights/buttons)

### Neutral Palette
- **Background**: `#FFFFFF` (white)
- **Surface**: `#F8FAFC` (very light gray-blue)
- **Text Primary**: `#0F172A` (almost black)
- **Text Secondary**: `#64748B` (muted slate)

### Action Colors
- **Success/Green**: `#10B981`
- **Warning/Orange**: `#F59E0B`
- **Error/Red**: `#EF4444`

---

## Typography Style

### Primary Font (Recommended)
**Google Fonts:** `Inter` or `Plus Jakarta Sans`
- Clean, modern geometric sans-serif
- Matches engineering/professional aesthetic
- Free and web-safe via CDN

### Font Scale
- **H1**: 32px / 700 weight / tight tracking (-1%)
- **H2**: 26px / 600 weight / tight tracking (-1%)
- **H3**: 22px / 600 weight
- **Body**: 16px / 400 weight / regular tracking (0%)
- **Caption**: 14px / 400 weight

### Line Height
- H1-H2: 1.2
- Body text: 1.5-1.6
- Buttons: 1.2

---

## Spacing Rhythm

### Base Unit: `0.5rem` (8px)
```
xs: 0.25rem (4px)
sm: 0.5rem   (8px)
md: 1rem     (16px)
lg: 1.5rem   (24px)
xl: 2rem     (32px)
2xl: 3rem    (48px)
```

### Layout Grid
- **Container max-width**: `1200px`
- **Gutter**: `24px`
- **Section padding**: `80px` vertical / `24px` horizontal

---

## Hero Banner Pattern

### Slider/Carousel Structure
- Full-width banner above content
- Auto-play every 5-7 seconds
- Fading transitions between images
- Overlay gradient (dark blue → transparent) for text readability
- Call-to-action buttons centered or left-aligned
- Minimum 3 slides for rotation

### Image Aspect Ratio
- **Hero banner**: `16:9` responsive
- Breakpoint handling at 768px (stack vertically if needed)

---

## Section Layouts

### Common Pattern: `Content + CTA`
```
┌─────────────────────────────────────┐
│           Image / Visual            │
│         (left column, ~60%)         │
├─────────────────────────────────────┤
│          Headline + Body Text       │
│              (centered)             │
├─────────────────────────────────────┤
│   [CTA Button] [Learn More Link]    │
└─────────────────────────────────────┘
```

### Content Grid Cards
- 3-column layout on desktop
- Card elevation: subtle shadow + hover lift
- Consistent card height with flexbox

### Form Sections
- Max-width `500px` for forms
- Input group spacing: `1.5rem` vertical
- Button full-width on mobile, compact side-by-side on desktop

---

## Component Guidelines

### Buttons
- **Primary**: Background `#1E40AF`, Text white
- **Secondary**: Background transparent, Border blue, Hover fill light blue
- **Outline**: Border `2px` solid, Text color matches border

### Cards
- Border radius: `8px` or `12px`
- Padding: `24px`
- Shadow hover: `0 4px 12px rgba(0,0,0,0.1)`

### Forms
- Input height: `48px`
- Border: `1px solid #E2E8F0`
- Focus ring: brand blue with 2px width

---

## Questions for Finalizing

### Color/font choices need confirmation:
1. **Primary dark blue**: Is `#1E40AF` matching the logo? Need exact hex from logo if available.
2. **Font preference**: Inter vs Plus Jakarta Sans — which better matches "engineering" vibe?
3. **Additional colors**: Do we need orange/warning colors for tool badges or alerts?
4. **Gradient strength**: Hero overlay — dark blue (opacity 0.9) or lighter (0.6)?

### Content sections to confirm:
5. **Company intro section**: What key points must be on homepage? (About, Services, Projects?)
6. **Line OA contact form**: What fields needed? (Name, Email, Phone, Message only? Or more?)
7. **Tools/Products section**: Should feature cards link to actual tools or just show services?
8. **Footer structure**: Links needed? Social media? Copyright notice?

---

## Next Steps

Once questions answered:
1. Lock exact color palette (hex codes)
2. Choose primary font family
3. Define hero images/slides content
4. Build section components per approved layout
