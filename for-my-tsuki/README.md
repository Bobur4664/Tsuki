# For my Tsuki — cinematic letter

A romantic single-page letter experience made with HTML, CSS and vanilla JavaScript.

## Run locally

1. Extract the ZIP archive.
2. Open the `for-my-tsuki` folder in VS Code.
3. Open `index.html` with Live Server (or open it directly in a browser).

## Files

- `index.html` — page structure and letter text
- `style.css` — intro, envelope, opened scene, phone layout, petals
- `script.js` — envelope opening, replay, scene scaling, falling petals and sparks
- `envelope.png`, `rose.png` — artwork
- `velvet.png` — velvet fabric behind the opened scene (replace with your own photo if you like; keep a transparent top edge)

## How the opened scene works

On landscape screens (>=1100px wide) the scene is a fixed 1672x941 composition that script.js scales to fit
the window, so it always looks like the mockup. On phones and tablets it switches to a stacked layout.

Google Fonts (Cormorant Garamond, Parisienne, DM Sans) are loaded online. Everything else is local.
