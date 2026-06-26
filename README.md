# Save Our Wildlife — Multimedia CAT 2, Section C

**Student:** Jeremy Waruhiu  
**Reg No:** 166263  
**Course:** ICS 4B — Multimedia  
**Submission:** CAT 2, Section C (Coding Question)

---

## Project Structure

This project demonstrates **separation of content** as required by the brief. Each concern lives in its own file:

| File | Purpose |
|------|---------|
| `index.html` | Page structure and semantic markup only |
| `styles.css` | All visual styling, responsive design, and accessibility states |
| `script.js` | Toggle button behaviour (play/hide/pause logic) |
| `wildlife.mp4` | The promotional video asset |
| `README.md` | This file |

No frameworks, no CDNs, no build step. Pure HTML, CSS, and JavaScript.

---

## Interpretation of the Brief

The question states: *"Embeds a video called wildlife.mp4 with playback controls."*

This has been interpreted **literally**: the `<video>` element in `index.html` references the source path `wildlife.mp4` directly:

```html
<video src="wildlife.mp4" controls ...>
```

As a result, the page will **only load a video file named exactly `wildlife.mp4`** placed in the repository root alongside `index.html`. This is intentional and matches the wording of the brief. Renaming the file (e.g. to `Wildlife.mp4`, `wildlife.MP4`, or any other name) will cause the video to fail to load, because:

1. The `src` attribute uses a relative path that points to that exact filename.
2. GitHub Pages runs on a case-sensitive Linux server, so filename casing must match precisely.

If a different video is to be used, either rename it to `wildlife.mp4` or update the `src` attribute in `index.html` to match the new filename.

---

## Rubric Coverage

| Requirement | Marks | Implementation |
|---|---|---|
| Heading "Save Our Wildlife" | 2 | `<h1>` in `index.html` |
| Embedded video with controls | 4 | `<video src="wildlife.mp4" controls>` |
| Description below video | 2 | `<p class="dossier-description">` |
| Toggle button (play / hide / pause) | 3 | `#toggleBtn` wired in `script.js` |
| Accessibility + responsive CSS | 4 | Semantic landmarks, ARIA, skip link, `prefers-reduced-motion`, mobile-first breakpoints |

---

## Design Direction

The page uses a **"Conservation Field Dossier"** aesthetic — editorial magazine layout combined with a vintage field-research journal feel. Parchment background, serif display typography, monospace metadata, and a faux rubber-stamp accent. This was a deliberate choice to make the page feel intentional and distinct rather than a generic landing page.

---

## Accessibility Notes

- Semantic HTML5 landmarks (`<header>`, `<main>`, `<footer>`)
- Skip-to-content link as the first focusable element
- `aria-label` on the video, `aria-pressed` and `aria-controls` on the toggle button
- Visible focus rings via `:focus-visible`
- `prefers-reduced-motion` media query disables transitions for users who request it
- Colour palette tested against WCAG AA contrast ratios

---

## Live Demo

GitHub Pages: <https://jeremywaruhiu.github.io/166263-CAT2-ICS4B/>