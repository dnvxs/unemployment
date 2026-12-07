# FIELDNOTES / 026 — Unemployment

A responsive, portfolio-inspired interactive presentation about unemployment in the Philippines. Built with semantic HTML, CSS, and dependency-free JavaScript.

## Project structure

- `index.html` — page structure, metadata, and accessible dialog shells
- `style.css` — visual system, responsive layouts, motion, and reduced-motion support
- `script.js` — chapter content, card rendering, navigation, and dialog behavior

## Run locally

Open `index.html` in a modern browser. No build step, package manager, or framework is required.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Presentation features

- 14 chapters, including a dedicated conclusion and a consolidated references chapter
- Responsive chapter gallery with hover, keyboard-focus, and tap interactions
- Full-screen chapter viewer with previous/next navigation and a progress indicator
- Keyboard navigation: `←` / `→` to move and `Esc` to close
- Focus restoration and keyboard focus containment in dialogs
- Mobile-friendly layout and reduced-motion support
- No JavaScript frameworks or external runtime dependencies

## Images and fonts

Photographs are loaded from Unsplash image URLs, and typefaces are loaded from Google Fonts. An internet connection is required for those external assets. For an offline version, download the images and fonts and update their paths to local files.

## Content integrity

Chapter content is based on `MIL WKWKW INFOS.pdf`. The August 2026 and September 2026 unemployment figures are deliberately kept in separate chapters because they refer to different reporting periods. The references chapter consolidates duplicate bibliography entries while retaining the distinct sources listed in the PDF. The presentation does not add an unsupported policy program or claim that one factor alone explains unemployment.
