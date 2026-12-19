# Repository Guidelines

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
