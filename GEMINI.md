# Workspace Guidelines

## Strict Layout Constraint Rule

When generating, modifying, or refactoring user interfaces, CSS, Tailwind classes, or component templates:

1. **Zero Layout Shift & Bounding Box Integrity**:
   - Every container MUST respect its parent bounding box. Explicitly prevent accidental overflow, horizontal scrollbars, and unconstrained element expansion.
   - Use `min-w-0`, `max-w-full`, and `overflow-hidden` (or `overflow-x-auto` when horizontal scrolling is intentionally desired) on flex children and grid items to avoid text truncation and container blowout.
   - Always specify `width` and `height` (or aspect ratios e.g. `aspect-video`, `aspect-square`) on media and image elements to eliminate Cumulative Layout Shift (CLS).

2. **Mobile-First Responsive Layouts**:
   - Build mobile-first: base classes apply to mobile viewport (`<640px`), then layer `sm:`, `md:`, `lg:`, `xl:` breakpoints progressively.
   - Never use fixed pixel widths on root layout containers (`width: 1200px`); use fluid containers (`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`).

3. **Flex & Grid Discipline**:
   - For lists and grids, use CSS Grid with `repeat(auto-fit, minmax(min(100%, 280px), 1fr))` to guarantee fluid wrapping across all screen widths without broken margins.
   - Ensure interactive controls (buttons, inputs) meet minimum touch target sizes (`min-h-[44px] min-w-[44px]` on touch devices).

4. **Typography & Text Safety**:
   - Apply `break-words` or `truncate` with tooltip fallback where dynamic user input or long URLs may appear.
   - Maintain line lengths within comfortable readability bounds (45-75 characters / `max-w-prose`).

5. **Accessibility & Contrast**:
   - Maintain WCAG 2.1 AA compliance across both Light and Dark themes. Text contrast must be >= 4.5:1 for normal text and >= 3:1 for large text.


## Project Folder Structure

All files in this repository MUST follow this strict folder organization:

- `lock/` — Lock screen / passcode dial entry (`index.html`, `css/`, `js/`).
- `pages/page1/` — Page 1 files and assets.
- `pages/page2/` — Page 2 files and assets (`page2.html`, `css/`, `js/`, data/SVG assets).
- `pages/page3/` — Page 3 files and assets.
- `pages/page4/` — Page 4 (Bouquet Test) files and assets (`page4.html`, `css/`, `js/`, `video/`, `tools/lily_bouquet.py`).
- `pages/page5/` — Page 5 (Whispering Garden of Dreams) built static bundle and assets (`index.html`, `assets/`, `garden/`, `night/`).
- `pages/page6/` — Page 6 (Code Sakura) files (`index.html`).
- `pages/page7/` — Page 7 (Heart of Devotion) files (`index.html`, `fonts/`).
- `pages/page8/` — Page 8 (Petals of Love) standalone bundle (`index.html`).
- `pages/page9/` — Page 9 (Stardust Rose Bouquet) standalone bundle (`index.html`).
- `pages/page10/` — Page 10 (Flower Garden Test) true 3D procedural flower garden (`index.html`).
- `tests/` — All test files (`test_*.html`, `test_*.js`, and test scripts).

When adding new files, place them in the matching folder above rather than the repository root, and keep relative links (`../pages/...`, `../../lock/...`) intact.
