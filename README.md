# Pul — Portfolio

A static personal portfolio styled after **KDE Plasma 6 (Breeze) / NiriWM / HyperOS** — frosted floating panels, soft switchable wallpapers, rounded tiling windows, and zero build step.

The original sample in `D:\aaaa` was left untouched.

## Files

- `index.html` — Floating top panel, 6 workspace sections, bottom dock, KRunner launcher + Konsole shell modal
- `css/style.css` — Frosted glass surfaces, Light/Dark themes, and 3 wallpaper tints (`Breeze`, `Sage`, `Warm`)
- `js/data.js` — All content in one place (featured apps, projects, rigs, skills, timeline, garage, contacts)
- `js/main.js` — Rendering, tabbed project cards, filters, copy-handle/spec buttons, KRunner search (`Ctrl+K`), and Konsole shell (`` ` ``)
- `assets/favicon.svg` — Minimal Breeze-blue favicon

## Shortcuts

- `Ctrl+K` — Open **Quick Jump** (KRunner-style launcher)
- `` ` `` — Open **Konsole** shell (`help`, `neofetch`, `auralis`, `peripheral`, `devuan`, `rigs`, `skills`, `garage`, `theme`, `wall`, `clear`, `exit`)

## Running locally

Double-click `index.html`, or run a quick local server:

```powershell
python -m http.server 8000 -d D:\portfolio
```

Then open `http://localhost:8000`.
