# MeroTube

A modern, lightweight, **100% client-side** HTML5 streaming player for **Nepali & Hindi live TV channels**, **Nepali movies**, **web series**, and **custom M3U / HLS / YouTube playlists** — hosted completely free on GitHub Pages.

## Features

- **Modern Dark & Light UI** — Responsive OTT-style layout with Devanagari font support (`Noto Sans Devanagari`)
- **Video.js 8 Player** — Supports HLS (`.m3u8`), MP4, and YouTube embeds
- **Fullscreen `MeroTube` Watermark** — Stays visible in normal, theater, and native fullscreen modes
- **Up Next Rail & Theater Mode** — Quick-switch channels side-by-side or expand to theater view
- **Global Live Search** — Search across all categories simultaneously, including Romanized keywords for Nepali movies (press `/` to focus)
- **Favorites & Recently Watched** — Automatically saved locally in your browser (`localStorage`)
- **Custom Streams & M3U Importer** — Play any `.m3u8`, `.mp4`, or YouTube URL, import `.m3u`/`.m3u8` files, or load public Nepal/India IPTV lists in one click
- **Smart Error & Logo Fallbacks** — Graceful retry UI for offline/mixed-content streams and initials badges when external logos fail to load
- **Keyboard Shortcuts** — `/` (Search), `Esc` (Close modal/player), `←` / `→` (Previous/Next channel)
- **Desktop C++ Player (`desktop-cpp/`)** — Native `C++20 + Qt6 + libmpv` desktop app with zero browser CORS/HTTPS limits and persistent fullscreen watermark
- **PWA-ready Manifest** — Includes `icon/site.webmanifest` and app icons

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript (zero build step, zero server cost)
- [Video.js 8](https://videojs.com/) + `videojs-youtube`
- Font Awesome 6 & Google Fonts (`Plus Jakarta Sans`, `Noto Sans Devanagari`)

## Getting Started

```bash
git clone https://github.com/prchapagain/merotube.git
cd merotube
```

Open `index.html` in your browser or serve it locally with any static server (e.g. `python3 -m http.server 8080`).

## Adding Channels

You can either:
1. Click **Add Stream** directly in the app to save a single URL or import an `.m3u`/`.m3u8` playlist (stored locally in your browser).
2. Edit the `DEFAULT_CATALOG` array in `js/script.js` to add permanent built-in channels, movies, or series.

> **Note:** On HTTPS sites (such as GitHub Pages), modern browsers block insecure `http://` live streams due to mixed-content rules. Prefer `https://` streams when adding new channels.

## Author

Made with ♥ by **PR Chapagain** · [prchapagain.com.np](https://prchapagain.com.np)
