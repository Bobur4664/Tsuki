# For my Tsuki ♡ — cinematic v7

Open `index.html` in a browser (keep all files in one folder).

- `index.html` — structure (envelope intro + opened letter scene)
- `style.css` — all styling. The opened scene is a fixed 1456×819 composition that scales to any desktop screen; on phones/portrait it becomes a stacked layout.
- `script.js` — opening sequence (seal glow → letter slides out → scene), falling petals/sparks, replay button
- `envelope.png` — envelope (background removed, transparent)
- `rose.png` — rose with ribbon (the hanging "For my Tsuki" tag is HTML/CSS)
- `velvet.png` — velvet drape backdrop for the opened scene

## Music
Put your song in this folder as `song.mp3` — it starts (with a soft fade-in) when the envelope is opened. A round button in the bottom-right corner mutes/unmutes it. The song starts at 1:55 (`START_AT = 115` in `script.js`) and loops back to that moment. Change `START_AT` to begin from another second, or set `YOUTUBE_ID` for a YouTube fallback (works only when the site is hosted online, not from a local file).
