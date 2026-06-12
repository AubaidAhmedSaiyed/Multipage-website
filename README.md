# Web Development Projects — Full Documentation

VIDEO : https://youtu.be/8VcmD_LpzNU
## Task 7 — Multi-Page Website (Forma Studio)

### Objective
Build a complete, professional multi-page website with consistent navigation, responsive design, and a coherent visual identity across all pages.

### Product Concept
**Forma Studio** is a fictional architecture and design practice based in Vadodara, Gujarat. Established in 2009, the studio specialises in residential, commercial, cultural, and urban-scale projects. The website communicates craft, precision, and considered design thinking.

### File Structure
```
forma-studio/
├── index.html       — Home page
├── about.html       — About page
├── services.html    — Services page
├── contact.html     — Contact page
├── all.css          — Single unified stylesheet (all pages)
├── nav.js           — Shared: hamburger toggle + scroll-reveal
└── contact.js       — Contact form validation
```

> The CSS started as five separate files (`styles.css`, `home.css`, `about.css`, `services.css`, `contact.css`) and was later merged into a single `all.css` using `cat`. All four HTML files were updated to reference only `all.css`.

### Shared Components

#### Navigation (`nav` in `all.css` + `nav.js`)
- Fixed at the top, `height: 68px`, using `backdrop-filter: blur(14px)` for glassmorphism
- Logo uses `Barlow Condensed` bold with a small cobalt dot as a brand mark
- Nav links use `IBM Plex Mono` at small size with letter-spacing — understated and technical
- Active page link is highlighted in cobalt with a bottom underline that scales in from the left using `transform: scaleX()` on `::after`
- Contact link uses the `.nav-cta` class — dark background that turns cobalt on hover
- On screens `≤680px`, links hide and a hamburger button appears (same 3-bar animation pattern as Task 2)
- `nav.js` handles the hamburger toggle and also initialises `IntersectionObserver` for scroll-reveal on every page

#### Footer (`footer` in `all.css`)
- Dark ink background (`#1a1916`) — creates strong visual closure on every page
- Four-column grid: brand column (wider) + Pages, Services, Contact columns
- Collapses to 2 columns at `≤900px`, then 1 column at `≤680px`
- Bottom bar has copyright and three social icon buttons (styled as small bordered labels: IG, LI, BE)
- Identical markup and classes on all four pages — only `all.css` styles it

#### Scroll Reveal
- `.reveal` elements start at `opacity: 0; transform: translateY(22px)`
- `IntersectionObserver` in `nav.js` adds `.visible` when 10% of the element enters the viewport
- Stagger classes `.reveal-d1` through `.reveal-d4` add `transition-delay` of 0.1s–0.4s to create cascading entrance effects

### Page — Home (`index.html` + `home.css`)

#### Hero Section
- Full viewport height with a CSS grid-line background (two perpendicular `linear-gradient` layers)
- Two-column layout: headline/text on left, stats block + blueprint illustration on right
- The illustration is an inline SVG drawn as an architectural elevation — no external image files needed
- Stats block uses a 3-column CSS grid with hairline separators (gap + background colour technique)
- Headline uses `Barlow Condensed` at `clamp(4rem, 10vw, 8rem)` — scales fluidly between viewport sizes
- All hero elements animate in with staggered `@keyframes heroIn` on page load

#### Marquee Strip
- A scrolling ticker in a dark band using `@keyframes marquee` (`translateX(0)` to `translateX(-50%)`)
- Content is duplicated in the HTML so the loop appears seamless — when the first copy scrolls out, the second copy has already started
- Cobalt dots separate the service names

#### Work (Projects) Grid
- Three project cards in a 3-column CSS grid with hairline separators
- Each card has an SVG illustration (architectural drawings: floor plan, elevation, section)
- On hover, the SVG scales up slightly (`transform: scale(1.03)`) with a smooth `transition`
- Collapses to 2 columns at `≤900px` and 1 column at `≤600px`

#### Approach Section
- Two-column layout: section heading and copy on left, three principle cards on right
- Each principle card (A, S, C) sits in a bordered row with a large cobalt letter on the left
- Background uses the off-white surface colour to create visual separation from the hero

#### CTA Banner
- Dark-background panel spanning the full container width
- Flexbox layout: large headline left, button right — collapses on mobile

### Page — About (`about.html` + section of `all.css`)

#### Page Hero
- Two-column layout: title on left, descriptive paragraph on right
- The off-white background and dashed bottom border signal a page header pattern consistent across all inner pages

#### Story Section
- Two-column grid: body copy on left, tall SVG building illustration on right
- Illustration represents the Forma Studio building in Vadodara — labelled in monospace at the bottom
- A small caption below the illustration with a cobalt year label and grey description

#### Values Section
- Dark ink background — only dark section on this page, creates contrast and emphasis
- Three values in a grid with large dimmed numbers (1, 2, 3) in cobalt
- Cards darken slightly on hover using a `background` transition

#### Team Section
- Four-column grid of team member cards
- Avatar placeholders are inline SVGs (silhouette shapes — circle head, ellipse body) — no real photos needed
- Each card: avatar, name, role (cobalt monospace), short bio
- Collapses to 2-column at `≤900px`, 1-column at `≤500px`

### Page — Services (`services.html` + section of `all.css`)

#### Services List
- Four services rendered as horizontal rows, each separated by a hairline border
- Three-column grid per row: large dimmed number on left, text body in centre, SVG illustration on right
- Large faded numbers (`3.5rem`, colour `var(--light)`) act as decorative indices without competing with the service name
- Each service has: name, a small bordered tag (e.g. "Core Service"), description paragraph, and a bulleted checklist with em-dash bullets coloured cobalt
- The SVG illustrations for each service differ: floorplan, interior section, urban block map, renovation split diagram
- On screens `≤1000px`, the illustration column is hidden (`display: none`) to keep the layout clean; on `≤680px`, the number column also collapses

#### Process Steps
- Four steps in a 7-column grid: `1fr auto 1fr auto 1fr auto 1fr` — steps alternate with arrow separators
- Each step card has a monospace index, a condensed title, and a short description
- Arrows are `→` characters in cobalt, hidden on mobile where the grid collapses to 2 columns

### Page — Contact (`contact.html` + section of `all.css` + `contact.js`)

#### Contact Hero
- Two-column split: contact information on left, form on right
- Left column has title, descriptive paragraph, and a detail list (Email, Phone, Studio address, Hours) — each row uses a small-grid layout with a monospace label and a value

#### Contact Form
- Built with semantic HTML (`<form>`, `<label>`, `<input>`, `<select>`, `<textarea>`) but no `<form>` submit behaviour — the default is prevented with `e.preventDefault()`
- Fields: name, email (side by side in a row), project type (select), budget range (select), message (textarea)
- Select dropdowns use a custom SVG chevron arrow injected via `background-image` in CSS
- On focus, inputs get a cobalt border and a soft cobalt glow (`box-shadow: 0 0 0 3px rgba(27,79,255,0.08)`)
- Error states add a red border and display an error message below the field
- On valid submission, the form hides and a success message appears with a green checkmark SVG

#### Form Validation (`contact.js`)
- Name: must not be empty
- Email: tested against `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Message: must be at least 20 characters
- Errors clear individually as the user types (`input` event listener)
- Submit button is disabled and its text changes to "Sending…" while the simulated 800ms delay runs

#### Office Cards
- Two cards in a 2-column grid, each with a schematic map SVG (grid lines + cobalt pin dot) and address information below
- Maps are purely SVG — no external map service, no API key needed
- Collapses to 1 column at `≤900px`

### Design System (All Pages)

| Token | Value |
|---|---|
| White | `#f8f8f6` |
| Off-white | `#f0eeea` |
| Light grey | `#e4e2dc` |
| Ink (black) | `#1a1916` |
| Soft ink | `#4a4845` |
| Mid grey | `#999690` |
| Cobalt accent | `#1b4fff` |
| Display font | Barlow Condensed |
| Body font | Barlow |
| Mono font | IBM Plex Mono |

### CSS Architecture
The final `all.css` is organised in this order:

1. Google Fonts `@import`
2. CSS custom properties (`:root`)
3. Reset and base styles
4. Navigation styles
5. Footer styles
6. Shared utility classes (`.section-label`, `.section-heading`, `.divider`, `.btn`, `.reveal`)
7. Responsive shared rules
8. Home page styles
9. About page styles
10. Services page styles
11. Contact page styles

### Responsive Breakpoints (Shared)

| Breakpoint | Behaviour |
|---|---|
| `> 900px` | Full desktop: multi-column footer, all section grids intact |
| `≤ 900px` | Footer 2-column, some section grids collapse |
| `≤ 680px` | Hamburger nav, footer 1-column, most grids go single-column |
| `≤ 500px` | Page titles reduce, form rows stack, team grid 1-column |

---

## General Patterns Used Across All Projects

### CSS Custom Properties
Every project defines design tokens in `:root` — colours, fonts, spacing, and radii — so values are changed in one place and propagate everywhere.

### Clamp for Fluid Typography and Spacing
`clamp(min, preferred, max)` is used throughout for font sizes and padding, creating layouts that scale smoothly between mobile and desktop without relying solely on breakpoints.

### CSS Grid with Hairline Separators
Instead of adding `border` to individual cards, the grid container gets a `background` colour (the border colour) and `gap: 1px`. The gaps reveal the background, creating hairline borders that never double up or require `:last-child` resets.

### IntersectionObserver for Scroll Animation
All four projects use `IntersectionObserver` instead of scroll event listeners. This is more performant (does not fire on every scroll frame) and the browser handles the debouncing automatically.

### SVG as Inline Illustrations
No external images were used in any project. All illustrations — architectural drawings, avatar placeholders, map pins, project cards — are inline `<svg>` elements with shapes, lines, and text nodes. This means zero network requests for visuals, no broken image states, and perfect scalability at any resolution.

### Semantic HTML
Forms use `<label>` with matching `for`/`id` pairs. Navigation uses `<nav>`, `<ul>`, `<li>`. Page sections use `<section>`. Headings follow a logical `h1 → h2 → h3 → h4` hierarchy on every page. Buttons use `<button>`, not styled `<div>` or `<a>` tags, so they are keyboard-accessible by default.
