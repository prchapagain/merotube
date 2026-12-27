# MeroTube Desktop (C++20 + Qt6 + libmpv)

Native cross-platform desktop player for **MeroTube** with zero browser CORS or HTTPS mixed-content restrictions.

## Features

- Native **`libmpv`** playback (`HLS .m3u8`, `HTTP/HTTPS`, `MP4`, `MKV`, `RTSP`, `RTMP`)
- **Persistent `MeroTube` logo watermark** rendered on top of the video widget (stays visible even in fullscreen mode)
- Modern dark OTT interface with sidebar categories, instant search (`/`), and Favorites (`QSettings`)
- Import local **`.m3u` / `.m3u8`** playlists, paste stream URLs, or load public Nepal/India IPTV lists in one click
- Keyboard shortcuts: `F` / double-click (Fullscreen), `Space` (Play/Pause), `/` (Search), `Esc` (Exit fullscreen)

## Build (Ubuntu / Debian)

```bash
sudo apt-get update
sudo apt-get install -y build-essential cmake pkg-config qt6-base-dev libmpv-dev
cmake -S desktop-cpp -B desktop-cpp/build -DCMAKE_BUILD_TYPE=Release
cmake --build desktop-cpp/build -j
./desktop-cpp/build/merotube-desktop
```
