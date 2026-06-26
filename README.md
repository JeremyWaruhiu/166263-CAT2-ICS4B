# Save Our Wildlife — Conservation Field Dossier

Section C multimedia submission. Pure HTML/CSS/JS — no frameworks, no CDNs, no build step.

## Structure

- `index.html` — page structure and semantic markup only. No inline styles or scripts.
- `styles.css` — all visual styling, including the parchment/grain background, the
  "field log" rail, the rubber-stamp element, and the responsive layout. Palette and
  font stacks are defined as custom properties on `:root`.
- `script.js` — toggle logic for the play/hide button only. Runs on `DOMContentLoaded`
  and uses `addEventListener` (no inline `onclick`).
- `wildlife.mp4` — referenced by the `<video>` element's `src`. Drop the actual footage
  file in the repo root with this filename before final submission; the markup does not
  require it to be present to validate.

## Behaviour

The toggle button (`#toggleBtn`) controls `#wildlifeVideo`:

- Hidden → click shows the video and starts playback.
- Visible + playing → click pauses and hides it again.
- Visible + paused → click resumes playback (stays visible).

Button label and `aria-pressed` update automatically via the video's `play`/`pause`
events.

## Accessibility

Skip-to-content link, semantic `<header>/<main>/<footer>`, visible focus rings,
`aria-label` on the video, `aria-pressed`/`aria-controls` on the toggle, and a
`prefers-reduced-motion` query that disables the background grain animation and
transitions.
