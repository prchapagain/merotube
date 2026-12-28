/* ============================================
   MeroTube v2 — Player & Catalog Logic
   100% client-side (localStorage powered)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEYS = {
        favorites: 'merotube_favorites_v2',
        recent: 'merotube_recent_v2',
        custom: 'merotube_custom_streams_v2',
        theme: 'merotube_theme_v2',
        theater: 'merotube_theater_v2',
    };

    const CATEGORY_LABELS = {
        all: 'All Channels & Videos',
        nepali: 'Nepali TV',
        hindi: 'Hindi & Global',
        movies: 'Nepali Movies',
        series: 'Web Series',
        favorites: 'Favorites',
        custom: 'My Streams',
    };

    const FALLBACK_GRADIENTS = [
        'linear-gradient(135deg, #00c2ff, #2563eb)',
        'linear-gradient(135deg, #ff3b5c, #f97316)',
        'linear-gradient(135deg, #8b5cf6, #ec4899)',
        'linear-gradient(135deg, #10b981, #0ea5e9)',
        'linear-gradient(135deg, #f59e0b, #ef4444)',
        'linear-gradient(135deg, #6366f1, #06b6d4)',
    ];

    // Built-in catalog (live TV streams verified HTTPS + EXTM3U + CORS enabled)
    const DEFAULT_CATALOG = [
        // Nepali Channels
        {
            id: 'np-kantipur-hd',
            category: 'nepali',
            kind: 'live',
            title: 'Kantipur HD',
            src: 'https://ktvhdsg.ekantipur.com:8443/high_quality_85840165/hd/playlist.m3u8',
            img: 'https://i.imgur.com/HEVo2Gc.png',
            isLogo: true,
        },
        {
            id: 'np-divya-darshan',
            category: 'nepali',
            kind: 'live',
            title: 'Divya Darshan TV HD',
            src: 'https://live.divyadarshantv.com/hls/0/stream.m3u8',
            img: 'https://i.ibb.co/WWn5gFnp/Divya-Darshan-TV-HD.png',
            isLogo: true,
        },
        {
            id: 'np-capital-tv',
            category: 'nepali',
            kind: 'live',
            title: 'Capital TV HD',
            src: 'https://streaming.tvnepal.com:19360/capitaltv/capitaltv.m3u8',
            img: 'https://i.imgur.com/hb4bq1t.png',
            isLogo: true,
        },
        {
            id: 'np-nepal-1',
            category: 'nepali',
            kind: 'live',
            title: 'Nepal 1',
            src: 'https://cdn.pishow.tv/ott/live/1490/master.m3u8',
            img: 'https://i.ibb.co/bMZpdbYJ/Nepal-1.png',
            isLogo: true,
        },
        {
            id: 'np-ray-tv',
            category: 'nepali',
            kind: 'live',
            title: 'Ray TV HD',
            src: 'https://streaming.tvnepal.com:19360/raynewsdaily/720p.m3u8',
            img: 'https://i.ibb.co/HpXHd5bQ/Ray-TV-HD.png',
            isLogo: true,
        },
        {
            id: 'np-tv-today-janakpur',
            category: 'nepali',
            kind: 'live',
            title: 'TV Today Janakpur',
            src: 'https://tvtoday.rpmc.com.np/hls/bipashatech/1_2/index.m3u8',
            img: 'https://i.imgur.com/5fZF69m.png',
            isLogo: true,
        },
        {
            id: 'np-angel-tv',
            category: 'nepali',
            kind: 'live',
            title: 'Angel TV Nepal',
            src: 'https://janya-digimix.akamaized.net/vglive-sk-109639/nepali/ngrp:angelnepali_all/playlist.m3u8',
            img: 'https://i.imgur.com/qKLEGU7.png',
            isLogo: true,
        },
        {
            id: 'np-yrf-music',
            category: 'nepali',
            kind: 'live',
            title: 'YRF Music Nepal',
            src: 'https://vidaa.kableone.com/hls/live/2111218/YrfMusic/1.m3u8',
            img: 'https://i.imgur.com/mxx05Z9.png',
            isLogo: true,
        },
        {
            id: 'np-hanuman-chalisa',
            category: 'nepali',
            kind: 'vod',
            title: 'Hanuman Chalisa',
            src: 'https://youtu.be/9Q5lNbZw5Qk',
            img: 'https://img.youtube.com/vi/9Q5lNbZw5Qk/hqdefault.jpg',
            isLogo: false,
        },

        // Hindi & Global Channels (verified working HTTPS + CORS)
        {
            id: 'hi-and-tv',
            category: 'hindi',
            kind: 'live',
            title: '&TV International',
            src: 'https://3f56f997.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9BbmRUVl9ITFM/playlist.m3u8',
            img: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SYMANDTV/images/LOGO_HD/LOGO_HD_image.png',
            isLogo: true,
        },
        {
            id: 'hi-colors',
            category: 'hindi',
            kind: 'live',
            title: 'Colors',
            src: 'https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/sg/YuppTV/ColorsAPAC.m3u8',
            img: 'https://i.imgur.com/M8uCJ0D.png',
            isLogo: true,
        },
        {
            id: 'hi-colors-cineplex',
            category: 'hindi',
            kind: 'live',
            title: 'Colors Cineplex',
            src: 'https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/gb/YuppTV/ColorsCineplexUK.m3u8',
            img: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_COLORS_CINEPLEX/images/LOGO_HD/image.png',
            isLogo: true,
        },
        {
            id: 'hi-b4u-movies',
            category: 'hindi',
            kind: 'live',
            title: 'B4U Movies',
            src: 'https://cdn.pishow.tv/ott/live/419/master.m3u8',
            img: 'https://i.imgur.com/M9kMFJl.png',
            isLogo: true,
        },
        {
            id: 'hi-b4u-kadak',
            category: 'hindi',
            kind: 'live',
            title: 'B4U Kadak',
            src: 'https://cdn.pishow.tv/ott/live/227/master.m3u8',
            img: 'https://dtil.tmsimg.com/assets/s142695_ld_h15_aa.png?lock=720x540',
            isLogo: true,
        },
        {
            id: 'hi-all-time-movies',
            category: 'hindi',
            kind: 'live',
            title: 'All Time Movies',
            src: 'https://fta.ektv.in/live/54/54_0.m3u8',
            img: 'https://yt3.googleusercontent.com/U4INXhwmEUOABHoemQBpI6C9t4jb9iBmDvZ3ZT3lAb9Au_jVl32NL8XDpy-9cBjRJ2LP69Ovzg=s900-c-k-c0x00ffffff-no-rj',
            isLogo: true,
        },
        {
            id: 'hi-dangal-2',
            category: 'hindi',
            kind: 'live',
            title: 'Dangal 2',
            src: 'https://live-dangal2.akamaized.net/liveabr/playlist.m3u8',
            img: 'https://i.imgur.com/BEr1r7L.png',
            isLogo: true,
        },
        {
            id: 'hi-dd-national',
            category: 'hindi',
            kind: 'live',
            title: 'DD National HD',
            src: 'https://fta.ektv.in/live/15/master.m3u8',
            img: 'https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20National.png',
            isLogo: true,
        },
        {
            id: 'hi-e24',
            category: 'hindi',
            kind: 'live',
            title: 'E 24',
            src: 'https://amg13643-amg13643c2-amgplt0016.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg13643-amg13643c2-amgplt0016/playlist.m3u8',
            img: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_E24/images/LOGO_HD/image.png',
            isLogo: true,
        },
        {
            id: 'hi-epic-bharat',
            category: 'hindi',
            kind: 'live',
            title: 'Epic Bharat',
            src: 'https://fta.ektv.in/live/471/master.m3u8',
            img: 'https://dtil.tmsimg.com/assets/GNLZZGG0032BW6T.png?lock=720x540',
            isLogo: true,
        },
        {
            id: 'hi-zoom-tv',
            category: 'hindi',
            kind: 'live',
            title: 'ZOOM TV',
            src: 'https://pubads.g.doubleclick.net/ssai/event/JCAm25qkRXiKcK1AJMlvKQ/master.m3u8',
            img: 'https://okteve.com/wp-content/uploads/media/050fe3b3bdb50730367e3eede501eaeb.jpeg',
            isLogo: true,
        },
        {
            id: 'hi-yrf-music',
            category: 'hindi',
            kind: 'live',
            title: 'YRF Music HD',
            src: 'https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01412-xiaomiasia-yrfmusic-xiaomi/playlist.m3u8',
            img: 'https://images.genius.com/279c9c8189f98d5ba38e3b97b2f76915.900x900x1.jpg',
            isLogo: true,
        },
        {
            id: 'hi-7x-music',
            category: 'hindi',
            kind: 'live',
            title: '7X Music',
            src: 'https://7xshreeshyam.akamaized.net/7XPunjabi/index.m3u8',
            img: 'https://jiotvimages.cdn.jio.com/dare_images/images/7X_Music.png',
            isLogo: true,
        },
        {
            id: 'hi-balle-balle',
            category: 'hindi',
            kind: 'live',
            title: 'Balle Balle HD',
            src: 'https://mcncdndigital.com/BalleBalle/livestream/playlist.m3u8',
            img: 'https://jiotvimages.cdn.jio.com/dare_images/images/Balle_Balle_TV.png',
            isLogo: true,
        },
        {
            id: 'hi-boogle-bollywood',
            category: 'hindi',
            kind: 'live',
            title: 'Boogle Bollywood',
            src: 'https://yuppnimrestreammum.akamaized.net/181224/smil:bogglebollywood.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b',
            img: 'https://jiotvimages.cdn.jio.com/dare_images/images/Boogle_Bollywood.png',
            isLogo: true,
        },
        {
            id: 'hi-bollywood-masala',
            category: 'hindi',
            kind: 'live',
            title: 'Bollywood Masala',
            src: 'https://lamhas.net/bollywoodmasala/index.m3u8',
            img: 'https://jiotvimages.cdn.jio.com/dare_images/images/bollywoodmasala.png',
            isLogo: true,
        },
        {
            id: 'hi-bollygold',
            category: 'hindi',
            kind: 'live',
            title: 'Bollygold',
            src: 'https://jmp2.uk/stvp-IN4000600Q',
            img: 'https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN4000600Q_20260805T003941SQUARE.png',
            isLogo: true,
        },
        {
            id: 'hi-ctv-india',
            category: 'hindi',
            kind: 'live',
            title: 'CTV Music',
            src: 'https://stream.ottlive.co.in/ctv/index.m3u8',
            img: 'https://d3jnkp3lrs2hd5.cloudfront.net/images/320x180/38fc08d3-8427-4330-b42e-23e92744c146.jpg',
            isLogo: true,
        },
        {
            id: 'hi-mtv-india',
            category: 'hindi',
            kind: 'live',
            title: 'MTV India',
            src: 'https://da86m1sqpm3o0.cloudfront.net/28072023/smil:mtvindia.smil/playlist.m3u8',
            img: '',
            isLogo: true,
        },
        {
            id: 'hi-aaj-tak',
            category: 'hindi',
            kind: 'live',
            title: 'Aaj Tak HD',
            src: 'https://feeds.intoday.in/aajtak/api/aajtakhd/master.m3u8',
            img: 'https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_AAJ_TAK/images/LOGO_HD/image.png',
            isLogo: true,
        },
        {
            id: 'hi-abp-news',
            category: 'hindi',
            kind: 'live',
            title: 'ABP News',
            src: 'https://abpmitv.akamaized.net/hls/live/2042842/abpnews/master.m3u8',
            img: 'https://dtil.tmsimg.com/assets/s158138_ld_h15_aa.png?lock=720x540',
            isLogo: true,
        },
        {
            id: 'hi-abp-ganga',
            category: 'hindi',
            kind: 'live',
            title: 'ABP Ganga',
            src: 'https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/ganga-livetv/master.m3u8',
            img: '',
            isLogo: true,
        },
        {
            id: 'hi-alright-tv',
            category: 'hindi',
            kind: 'live',
            title: 'Alright! TV',
            src: 'https://d3c7vdfq3tyeyw.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/rusk_media/v1/channel/ruskmedia/germane.m3u8',
            img: 'https://jiotvimages.cdn.jio.com/dare_images/images/alrght.png',
            isLogo: true,
        },
        {
            id: 'hi-anjan-tv',
            category: 'hindi',
            kind: 'live',
            title: 'Anjan TV',
            src: 'https://anjan.vstream.online/anjanorg/ngrp:anjan_hdall/playlist.m3u8',
            img: 'https://i.imgur.com/sh0yFSf.png',
            isLogo: true,
        },
        {
            id: 'hi-aastha-hd',
            category: 'hindi',
            kind: 'live',
            title: 'Aastha HD',
            src: 'https://aasthaott.akamaized.net/110923/smil:aasthatv.smil/index.m3u8',
            img: 'https://i.imgur.com/IqgrV92.png',
            isLogo: true,
        },
        {
            id: 'hi-aastha-bhajan',
            category: 'hindi',
            kind: 'live',
            title: 'Aastha Bhajan',
            src: 'https://d2lk5u59tns74c.cloudfront.net/out/v1/218f9e64bdce42369500e93cff50572f/index.m3u8',
            img: 'https://dtil.tmsimg.com/assets/s142514_ld_h15_aa.png?lock=720x540',
            isLogo: true,
        },
        {
            id: 'hi-the-q',
            category: 'hindi',
            kind: 'live',
            title: 'The Q',
            src: 'https://familyhls.avatv.live/hls/stream.m3u8',
            img: '',
            isLogo: true,
        },
        {
            id: 'hi-discovery',
            category: 'hindi',
            kind: 'live',
            title: 'Discovery Channel - Hindi',
            src: 'https://denver1769.pages.dev/Discovery/discovery_hd_hindi.m3u8',
            img: '',
            isLogo: true,
        },

        // Nepali Movies
        {
            id: 'mv-lakka-jawan',
            category: 'movies',
            kind: 'vod',
            title: 'लक्का जवान २०२४',
            keywords: 'lakka jawan 2024 nepali movie',
            src: 'https://www.youtube.com/watch?v=KwMI_u4CSzc',
            img: 'https://img.youtube.com/vi/KwMI_u4CSzc/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-kabaddi-4',
            category: 'movies',
            kind: 'vod',
            title: 'कबड्डी ४ - The Final Match',
            keywords: 'kabaddi 4 final match nepali movie',
            src: 'https://www.youtube.com/watch?v=7WR3qzB40V8',
            img: 'https://img.youtube.com/vi/7WR3qzB40V8/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-yathartha',
            category: 'movies',
            kind: 'vod',
            title: 'Yathartha - The Reality',
            src: 'https://www.youtube.com/watch?v=HBljixfMG-0',
            img: 'https://img.youtube.com/vi/HBljixfMG-0/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-manavta',
            category: 'movies',
            kind: 'vod',
            title: 'Manavta',
            src: 'https://www.youtube.com/watch?v=y7vMwo5Iowk',
            img: 'https://img.youtube.com/vi/y7vMwo5Iowk/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-fulbari',
            category: 'movies',
            kind: 'vod',
            title: 'Fulbari',
            src: 'https://www.youtube.com/watch?v=gBM4IwixICg',
            img: 'https://img.youtube.com/vi/gBM4IwixICg/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-uk-sweater',
            category: 'movies',
            kind: 'vod',
            title: 'UK Sweater',
            src: 'https://www.youtube.com/watch?v=vhS4YFaGDCg',
            img: 'https://img.youtube.com/vi/vhS4YFaGDCg/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-appa',
            category: 'movies',
            kind: 'vod',
            title: 'Appa',
            src: 'https://www.youtube.com/watch?v=TMQ0aqljWG4',
            img: 'https://img.youtube.com/vi/TMQ0aqljWG4/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-sano-mann',
            category: 'movies',
            kind: 'vod',
            title: 'Sano Mann',
            src: 'https://www.youtube.com/watch?v=442Aw7Dj_2w',
            img: 'https://img.youtube.com/vi/442Aw7Dj_2w/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-a-mero-hajur-4',
            category: 'movies',
            kind: 'vod',
            title: 'A Mero Hajur 4',
            src: 'https://www.youtube.com/watch?v=zOuQfyvw4mM',
            img: 'https://img.youtube.com/vi/zOuQfyvw4mM/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-dui-numbari',
            category: 'movies',
            kind: 'vod',
            title: 'Dui Numbari',
            src: 'https://www.youtube.com/watch?v=lgnmYWl26SY',
            img: 'https://img.youtube.com/vi/lgnmYWl26SY/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'mv-ghampani',
            category: 'movies',
            kind: 'vod',
            title: 'Ghampani',
            src: 'https://www.youtube.com/watch?v=xHbyrAIPn3Y',
            img: 'https://img.youtube.com/vi/xHbyrAIPn3Y/hqdefault.jpg',
            isLogo: false,
        },

        // Web Series
        {
            id: 'sr-sapne-ep1',
            category: 'series',
            kind: 'vod',
            title: 'Sapne Vs Zimmedari EP-1',
            src: 'https://www.youtube.com/watch?v=ZLmJgjY8FOo',
            img: 'https://img.youtube.com/vi/ZLmJgjY8FOo/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'sr-sapne-ep2',
            category: 'series',
            kind: 'vod',
            title: 'Sapne Vs Zimmedari EP-2',
            src: 'https://www.youtube.com/watch?v=ypN1PSk3kpw',
            img: 'https://img.youtube.com/vi/ypN1PSk3kpw/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'sr-sapne-ep3',
            category: 'series',
            kind: 'vod',
            title: 'Sapne Vs Zimmedari EP-3',
            src: 'https://www.youtube.com/watch?v=p2-m37D0phk',
            img: 'https://img.youtube.com/vi/p2-m37D0phk/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'sr-sapne-ep4',
            category: 'series',
            kind: 'vod',
            title: 'Sapne Vs Zimmedari EP-4',
            src: 'https://www.youtube.com/watch?v=0I9NkFoFEd8',
            img: 'https://img.youtube.com/vi/0I9NkFoFEd8/hqdefault.jpg',
            isLogo: false,
        },
        {
            id: 'sr-sapne-ep5',
            category: 'series',
            kind: 'vod',
            title: 'Sapne Vs Zimmedari EP-5',
            src: 'https://www.youtube.com/watch?v=ADdPLjzxGDE',
            img: 'https://img.youtube.com/vi/ADdPLjzxGDE/hqdefault.jpg',
            isLogo: false,
        },
    ];

    // Helpers for localStorage
    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Storage quota exceeded or unavailable
        }
    }

    // State
    let activeCategory = 'all';
    let searchQuery = '';
    let favorites = new Set(readJSON(STORAGE_KEYS.favorites, []));
    let recentIds = readJSON(STORAGE_KEYS.recent, []);
    let customStreams = readJSON(STORAGE_KEYS.custom, []);
    let currentItem = null;
    let isTheater = Boolean(readJSON(STORAGE_KEYS.theater, false));
    let toastTimer = null;

    // DOM References
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const brandHome = document.getElementById('brand-home');
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');
    const hero = document.getElementById('hero');
    const quickPlayBtn = document.getElementById('quick-play-btn');
    const heroCustomBtn = document.getElementById('hero-custom-btn');

    const categoryPills = document.getElementById('category-pills');
    const customPill = document.getElementById('custom-pill');
    const catalogHeading = document.getElementById('catalog-heading');
    const resultMeta = document.getElementById('result-meta');
    const mediaGrid = document.getElementById('media-grid');
    const emptyState = document.getElementById('empty-state');
    const emptyTitle = document.getElementById('empty-title');
    const emptyDesc = document.getElementById('empty-desc');
    const emptyResetBtn = document.getElementById('empty-reset-btn');

    const recentSection = document.getElementById('recent-section');
    const recentStrip = document.getElementById('recent-strip');
    const clearRecentBtn = document.getElementById('clear-recent-btn');

    const playerSection = document.getElementById('player-section');
    const playerLayout = document.getElementById('player-layout');
    const playerError = document.getElementById('player-error');
    const playerErrorTitle = document.getElementById('player-error-title');
    const playerErrorDesc = document.getElementById('player-error-desc');
    const retryStreamBtn = document.getElementById('retry-stream-btn');
    const errorNextBtn = document.getElementById('error-next-btn');

    const nowBadge = document.getElementById('now-badge');
    const nowCategory = document.getElementById('now-category');
    const nowTitle = document.getElementById('now-title');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const favCurrentBtn = document.getElementById('fav-current-btn');
    const theaterBtn = document.getElementById('theater-btn');
    const copyLinkBtn = document.getElementById('copy-link-btn');
    const closePlayerBtn = document.getElementById('close-player-btn');
    const upNextTitle = document.getElementById('up-next-title');
    const upNextCount = document.getElementById('up-next-count');
    const upNextList = document.getElementById('up-next-list');

    const openCustomModalBtn = document.getElementById('open-custom-modal');
    const customModal = document.getElementById('custom-modal');
    const closeCustomModalBtn = document.getElementById('close-custom-modal');
    const singleStreamForm = document.getElementById('single-stream-form');
    const playNowCustomBtn = document.getElementById('play-now-custom-btn');
    const customTitleInput = document.getElementById('custom-title');
    const customUrlInput = document.getElementById('custom-url');
    const customLogoInput = document.getElementById('custom-logo');
    const m3uFileInput = document.getElementById('m3u-file-input');
    const m3uTextarea = document.getElementById('m3u-textarea');
    const importM3uBtn = document.getElementById('import-m3u-btn');
    const clearCustomBtn = document.getElementById('clear-custom-btn');
    const toastEl = document.getElementById('toast');

    // Initialize Video.js
    const player = typeof videojs === 'function'
        ? videojs('video-player', {
            fluid: false,
            responsive: true,
            controls: true,
            preload: 'auto',
            youtube: { ytControls: 1 },
        })
        : null;

    if (player) {
        // Persistent watermark inside the Video.js root element
        // so it stays visible even in native fullscreen mode.
        const watermark = document.createElement('div');
        watermark.className = 'player-watermark';
        watermark.setAttribute('aria-hidden', 'true');
        watermark.innerHTML =
            '<span class="wm-dot"><i class="fa-solid fa-play"></i></span>' +
            '<span class="wm-mero">Mero</span><span class="wm-tube">Tube</span>';
        player.el().appendChild(watermark);

        player.on('error', () => {
            showPlayerError();
        });
        player.on('playing', () => {
            playerError.hidden = true;
        });
    }

    // Theme setup
    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        localStorage.setItem(STORAGE_KEYS.theme, theme);
    }

    applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || 'dark');

    themeToggle.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    });

    // Theater mode setup
    function applyTheaterMode() {
        playerLayout.classList.toggle('theater', isTheater);
        theaterBtn.classList.toggle('is-active', isTheater);
        theaterBtn.innerHTML = isTheater
            ? '<i class="fa-solid fa-compress"></i>'
            : '<i class="fa-solid fa-expand"></i>';
    }
    applyTheaterMode();

    // Utilities
    function getAllItems() {
        return [...DEFAULT_CATALOG, ...customStreams];
    }

    function getItemById(id) {
        return getAllItems().find((item) => item.id === id) || null;
    }

    function getFilteredItems() {
        const q = searchQuery.trim().toLowerCase();
        return getAllItems().filter((item) => {
            const matchesCategory =
                activeCategory === 'all' ||
                (activeCategory === 'favorites' ? favorites.has(item.id) : item.category === activeCategory);
            if (!matchesCategory) return false;
            if (!q) return true;
            return (
                item.title.toLowerCase().includes(q) ||
                (item.keywords || '').toLowerCase().includes(q) ||
                (CATEGORY_LABELS[item.category] || '').toLowerCase().includes(q)
            );
        });
    }

    function getSourceType(src) {
        const lower = src.toLowerCase();
        if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
            return 'video/youtube';
        }
        if (lower.includes('.m3u8')) {
            return 'application/x-mpegURL';
        }
        return 'video/mp4';
    }

    function getInitials(title) {
        const clean = (title || 'MT').trim();
        const words = clean.split(/\s+/).filter(Boolean);
        if (words.length >= 2) {
            return (words[0][0] + words[1][0]).toUpperCase();
        }
        return clean.slice(0, 2).toUpperCase();
    }

    function getGradient(seed) {
        let hash = 0;
        for (let i = 0; i < seed.length; i++) {
            hash = seed.charCodeAt(i) + ((hash << 5) - hash);
        }
        return FALLBACK_GRADIENTS[Math.abs(hash) % FALLBACK_GRADIENTS.length];
    }

    function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
    }

    function isMixedContentBlocked(src) {
        return window.location.protocol === 'https:' && src.startsWith('http://');
    }

    function showPlayerError() {
        if (!currentItem) return;
        playerError.hidden = false;
        if (isMixedContentBlocked(currentItem.src)) {
            playerErrorTitle.textContent = 'Blocked HTTP stream on HTTPS site';
            playerErrorDesc.textContent =
                'This channel uses an insecure http:// URL, which browsers block on HTTPS pages. Try another channel or add an HTTPS stream.';
        } else {
            playerErrorTitle.textContent = 'Stream unavailable right now';
            playerErrorDesc.textContent =
                'This live stream may be temporarily offline, geo-restricted, or experiencing CORS issues. Try retrying or switching to the next channel.';
        }
    }

    // Counts & Pills
    function updateCounts() {
        const all = getAllItems();
        const counts = {
            all: all.length,
            nepali: all.filter((i) => i.category === 'nepali').length,
            hindi: all.filter((i) => i.category === 'hindi').length,
            movies: all.filter((i) => i.category === 'movies').length,
            series: all.filter((i) => i.category === 'series').length,
            favorites: all.filter((i) => favorites.has(i.id)).length,
            custom: customStreams.length,
        };

        Object.entries(counts).forEach(([key, count]) => {
            const el = document.querySelector(`[data-count="${key}"]`);
            if (el) el.textContent = count;
        });

        customPill.hidden = customStreams.length === 0 && activeCategory !== 'custom';
    }

    // Create image with graceful fallback
    function createMediaImage(item, imgClass, fallbackClass) {
        const fallback = () => {
            const div = document.createElement('div');
            div.className = fallbackClass;
            div.style.background = getGradient(item.title || item.id);
            div.textContent = getInitials(item.title);
            return div;
        };

        if (!item.img) return fallback();

        const img = document.createElement('img');
        img.src = item.img;
        img.alt = item.title;
        img.loading = 'lazy';
        if (imgClass) img.className = imgClass;
        img.addEventListener('error', () => {
            const fb = fallback();
            img.replaceWith(fb);
        }, { once: true });
        return img;
    }

    // Render Recent Strip
    function renderRecent() {
        const items = recentIds.map(getItemById).filter(Boolean);
        recentSection.hidden = items.length === 0 || !playerSection.hidden;
        recentStrip.innerHTML = '';

        items.forEach((item) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'recent-chip';
            btn.appendChild(createMediaImage(item, '', 'recent-fallback'));

            const label = document.createElement('span');
            label.textContent = item.title;
            btn.appendChild(label);

            btn.addEventListener('click', () => playItem(item));
            recentStrip.appendChild(btn);
        });
    }

    // Render Catalog Grid
    function renderGrid() {
        const items = getFilteredItems();
        const headingBase = CATEGORY_LABELS[activeCategory] || 'Catalog';
        catalogHeading.textContent = searchQuery.trim()
            ? `Search results for "${searchQuery.trim()}"`
            : headingBase;
        resultMeta.textContent = `${items.length} item${items.length === 1 ? '' : 's'}`;

        mediaGrid.innerHTML = '';

        if (items.length === 0) {
            emptyState.hidden = false;
            if (activeCategory === 'favorites' && !searchQuery.trim()) {
                emptyTitle.textContent = 'No favorites yet';
                emptyDesc.textContent = 'Tap the heart icon on any channel, movie, or series to save it here.';
            } else {
                emptyTitle.textContent = 'Nothing found';
                emptyDesc.textContent = 'Try a different search keyword or add your own custom stream URL.';
            }
            return;
        }

        emptyState.hidden = true;

        items.forEach((item) => {
            const isPlaying = currentItem && currentItem.id === item.id;
            const isFav = favorites.has(item.id);

            const card = document.createElement('article');
            card.className = `media-card${isPlaying ? ' is-playing' : ''}`;
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `Play ${item.title}`);

            const thumbWrap = document.createElement('div');
            thumbWrap.className = `card-thumb-wrap${item.isLogo ? ' is-logo' : ''}`;
            thumbWrap.appendChild(createMediaImage(item, '', 'card-fallback'));

            const overlay = document.createElement('div');
            overlay.className = 'card-play-overlay';
            overlay.innerHTML = '<span class="card-play-circle"><i class="fa-solid fa-play"></i></span>';
            thumbWrap.appendChild(overlay);

            const badge = document.createElement('span');
            badge.className = `card-badge ${item.kind === 'live' ? 'live' : 'vod'}`;
            badge.textContent = item.kind === 'live' ? 'LIVE' : item.category === 'series' ? 'EPISODE' : 'VIDEO';
            thumbWrap.appendChild(badge);

            const favBtn = document.createElement('button');
            favBtn.type = 'button';
            favBtn.className = `card-fav-btn${isFav ? ' is-fav' : ''}`;
            favBtn.setAttribute('aria-label', isFav ? 'Remove from favorites' : 'Add to favorites');
            favBtn.innerHTML = `<i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFavorite(item.id);
            });
            thumbWrap.appendChild(favBtn);

            const body = document.createElement('div');
            body.className = 'card-body';

            const title = document.createElement('h3');
            title.className = 'card-title';
            title.textContent = item.title;

            const sub = document.createElement('div');
            sub.className = 'card-sub';
            const catSpan = document.createElement('span');
            catSpan.textContent = CATEGORY_LABELS[item.category] || 'Stream';
            sub.appendChild(catSpan);

            if (isPlaying) {
                const status = document.createElement('span');
                status.className = 'playing-indicator';
                status.textContent = 'Playing';
                sub.appendChild(status);
            }

            body.append(title, sub);
            card.append(thumbWrap, body);

            card.addEventListener('click', () => playItem(item));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    playItem(item);
                }
            });

            mediaGrid.appendChild(card);
        });
    }

    // Render Up Next rail
    function renderUpNext() {
        const list = getQueueForCurrent();
        upNextTitle.textContent = currentItem
            ? CATEGORY_LABELS[currentItem.category] || 'Up Next'
            : 'Up Next';
        upNextCount.textContent = list.length;
        upNextList.innerHTML = '';

        list.forEach((item) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `up-next-item${currentItem && currentItem.id === item.id ? ' is-playing' : ''}`;
            btn.appendChild(createMediaImage(item, 'up-next-thumb', 'up-next-fallback'));

            const meta = document.createElement('div');
            meta.className = 'up-next-meta';

            const name = document.createElement('div');
            name.className = 'up-next-name';
            name.textContent = item.title;

            const sub = document.createElement('div');
            sub.className = 'up-next-sub';
            sub.textContent = item.kind === 'live' ? 'LIVE TV' : 'Video';

            meta.append(name, sub);
            btn.appendChild(meta);
            btn.addEventListener('click', () => playItem(item));
            upNextList.appendChild(btn);
        });
    }

    function getQueueForCurrent() {
        if (!currentItem) return getAllItems();
        const sameCategory = getAllItems().filter((i) => i.category === currentItem.category);
        return sameCategory.length > 0 ? sameCategory : getAllItems();
    }

    function updateFavCurrentButton() {
        if (!currentItem) return;
        const isFav = favorites.has(currentItem.id);
        favCurrentBtn.classList.toggle('is-active', isFav);
        favCurrentBtn.innerHTML = `<i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
        favCurrentBtn.title = isFav ? 'Remove from favorites' : 'Add to favorites';
    }

    function toggleFavorite(id) {
        if (favorites.has(id)) {
            favorites.delete(id);
            showToast('Removed from favorites');
        } else {
            favorites.add(id);
            showToast('Saved to favorites');
        }
        writeJSON(STORAGE_KEYS.favorites, [...favorites]);
        updateCounts();
        updateFavCurrentButton();
        renderGrid();
    }

    function recordRecent(item) {
        if (!getItemById(item.id)) return;
        recentIds = [item.id, ...recentIds.filter((id) => id !== item.id)].slice(0, 10);
        writeJSON(STORAGE_KEYS.recent, recentIds);
    }

    // Player controls
    function playItem(item) {
        currentItem = item;
        playerError.hidden = true;
        playerSection.hidden = false;
        hero.hidden = true;
        recentSection.hidden = true;

        nowTitle.textContent = item.title;
        nowCategory.textContent = CATEGORY_LABELS[item.category] || 'Custom Stream';
        nowBadge.textContent = item.kind === 'live' ? 'LIVE' : 'VIDEO';
        nowBadge.className = `badge ${item.kind === 'live' ? 'badge-live' : 'badge-vod'}`;
        updateFavCurrentButton();

        if (player) {
            player.src({
                src: item.src,
                type: getSourceType(item.src),
            });
            const playPromise = player.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {
                    // Autoplay might be blocked by browser policy; user can hit play
                });
            }
        }

        if (isMixedContentBlocked(item.src)) {
            showPlayerError();
        }

        recordRecent(item);
        renderUpNext();
        renderGrid();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function closePlayer() {
        if (player) {
            player.pause();
            player.src([]);
        }
        currentItem = null;
        playerError.hidden = true;
        playerSection.hidden = true;
        hero.hidden = false;
        renderRecent();
        renderGrid();
    }

    function stepChannel(direction) {
        if (!currentItem) return;
        const queue = getQueueForCurrent();
        if (queue.length === 0) return;
        const idx = queue.findIndex((i) => i.id === currentItem.id);
        const nextIdx = (idx + direction + queue.length) % queue.length;
        playItem(queue[nextIdx]);
    }

    // Set category
    function setCategory(cat) {
        activeCategory = cat;
        categoryPills.querySelectorAll('.pill').forEach((pill) => {
            pill.classList.toggle('active', pill.dataset.category === cat);
        });
        renderGrid();
    }

    // Custom Stream / M3U Parsing
    function parseM3U(text) {
        const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const parsed = [];
        let pendingMeta = null;

        for (const line of lines) {
            if (line.startsWith('#EXTINF:')) {
                const logoMatch = line.match(/tvg-logo="([^"]*)"/i);
                const commaIdx = line.lastIndexOf(',');
                const title = commaIdx !== -1 ? line.slice(commaIdx + 1).trim() : 'Unnamed Channel';
                pendingMeta = {
                    title: title || 'Unnamed Channel',
                    img: logoMatch ? logoMatch[1] : '',
                };
            } else if (!line.startsWith('#') && /^https?:\/\//i.test(line)) {
                const meta = pendingMeta || { title: line.split('/').pop() || 'Custom Stream', img: '' };
                parsed.push({
                    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                    category: 'custom',
                    kind: line.toLowerCase().includes('.m3u8') ? 'live' : 'vod',
                    title: meta.title,
                    src: line,
                    img: meta.img,
                    isLogo: Boolean(meta.img),
                });
                pendingMeta = null;
            }
        }
        return parsed;
    }

    function openCustomModal(defaultTab = 'single') {
        customModal.hidden = false;
        switchModalTab(defaultTab);
    }

    function closeCustomModal() {
        customModal.hidden = true;
    }

    function switchModalTab(tabName) {
        document.querySelectorAll('.modal-tab').forEach((t) => {
            t.classList.toggle('active', t.dataset.tab === tabName);
        });
        singleStreamForm.classList.toggle('active', tabName === 'single');
        document.getElementById('m3u-panel').classList.toggle('active', tabName === 'm3u');
    }

    // Event Listeners
    brandHome.addEventListener('click', (e) => {
        e.preventDefault();
        closePlayer();
        searchQuery = '';
        searchInput.value = '';
        searchClear.hidden = true;
        setCategory('all');
    });

    quickPlayBtn.addEventListener('click', () => {
        const first = DEFAULT_CATALOG[0];
        if (first) playItem(first);
    });

    heroCustomBtn.addEventListener('click', () => openCustomModal('m3u'));
    openCustomModalBtn.addEventListener('click', () => openCustomModal('single'));
    closeCustomModalBtn.addEventListener('click', closeCustomModal);
    customModal.addEventListener('click', (e) => {
        if (e.target === customModal) closeCustomModal();
    });

    document.querySelectorAll('.modal-tab').forEach((tab) => {
        tab.addEventListener('click', () => switchModalTab(tab.dataset.tab));
    });

    singleStreamForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = customTitleInput.value.trim();
        const src = customUrlInput.value.trim();
        const img = customLogoInput.value.trim();
        if (!title || !src) return;

        const newItem = {
            id: `custom-${Date.now()}`,
            category: 'custom',
            kind: getSourceType(src) === 'application/x-mpegURL' ? 'live' : 'vod',
            title,
            src,
            img,
            isLogo: Boolean(img),
        };
        customStreams = [newItem, ...customStreams];
        writeJSON(STORAGE_KEYS.custom, customStreams);
        updateCounts();
        setCategory('custom');
        singleStreamForm.reset();
        closeCustomModal();
        playItem(newItem);
        showToast(`Saved "${title}"`);
    });

    playNowCustomBtn.addEventListener('click', () => {
        const title = customTitleInput.value.trim() || 'Custom Stream';
        const src = customUrlInput.value.trim();
        const img = customLogoInput.value.trim();
        if (!src) {
            customUrlInput.focus();
            return;
        }
        closeCustomModal();
        playItem({
            id: `temp-${Date.now()}`,
            category: 'custom',
            kind: getSourceType(src) === 'application/x-mpegURL' ? 'live' : 'vod',
            title,
            src,
            img,
            isLogo: Boolean(img),
        });
    });

    m3uFileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            m3uTextarea.value = String(reader.result || '');
            showToast(`Loaded ${file.name}`);
        };
        reader.readAsText(file);
    });

    function mergeCustomStreams(newItems) {
        const existingUrls = new Set(getAllItems().map((item) => item.src));
        const unique = newItems.filter((item) => !existingUrls.has(item.src));
        if (unique.length === 0) return 0;
        customStreams = [...unique, ...customStreams];
        writeJSON(STORAGE_KEYS.custom, customStreams);
        updateCounts();
        setCategory('custom');
        return unique.length;
    }

    document.querySelectorAll('[data-public-m3u]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const url = btn.dataset.publicM3u;
            const label = btn.dataset.publicLabel || 'Public IPTV';
            btn.disabled = true;
            const origHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
            try {
                const res = await fetch(url);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const text = await res.text();
                const imported = parseM3U(text);
                const added = mergeCustomStreams(imported);
                closeCustomModal();
                showToast(
                    added > 0
                        ? `Added ${added} channels from ${label}`
                        : `All channels from ${label} are already loaded`
                );
            } catch {
                showToast(`Could not load ${label} (check network/CORS)`);
            } finally {
                btn.disabled = false;
                btn.innerHTML = origHTML;
            }
        });
    });

    importM3uBtn.addEventListener('click', () => {
        const raw = m3uTextarea.value.trim();
        if (!raw) {
            showToast('Paste M3U text or choose a file first');
            return;
        }
        const imported = parseM3U(raw);
        if (imported.length === 0) {
            showToast('No valid http(s) stream URLs found');
            return;
        }
        const added = mergeCustomStreams(imported);
        m3uTextarea.value = '';
        m3uFileInput.value = '';
        closeCustomModal();
        showToast(
            added > 0
                ? `Imported ${added} stream${added === 1 ? '' : 's'}`
                : 'Those streams are already in your list'
        );
    });

    clearCustomBtn.addEventListener('click', () => {
        customStreams = [];
        writeJSON(STORAGE_KEYS.custom, customStreams);
        updateCounts();
        if (activeCategory === 'custom') setCategory('all');
        else renderGrid();
        showToast('Cleared custom streams');
    });

    categoryPills.addEventListener('click', (e) => {
        const pill = e.target.closest('.pill');
        if (!pill) return;
        setCategory(pill.dataset.category);
    });

    searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        searchClear.hidden = searchQuery.length === 0;
        renderGrid();
    });

    searchClear.addEventListener('click', () => {
        searchQuery = '';
        searchInput.value = '';
        searchClear.hidden = true;
        searchInput.focus();
        renderGrid();
    });

    emptyResetBtn.addEventListener('click', () => {
        searchQuery = '';
        searchInput.value = '';
        searchClear.hidden = true;
        setCategory('all');
    });

    clearRecentBtn.addEventListener('click', () => {
        recentIds = [];
        writeJSON(STORAGE_KEYS.recent, recentIds);
        renderRecent();
        showToast('Cleared watch history');
    });

    prevBtn.addEventListener('click', () => stepChannel(-1));
    nextBtn.addEventListener('click', () => stepChannel(1));
    errorNextBtn.addEventListener('click', () => stepChannel(1));
    retryStreamBtn.addEventListener('click', () => {
        if (currentItem) playItem(currentItem);
    });
    favCurrentBtn.addEventListener('click', () => {
        if (currentItem) toggleFavorite(currentItem.id);
    });
    theaterBtn.addEventListener('click', () => {
        isTheater = !isTheater;
        writeJSON(STORAGE_KEYS.theater, isTheater);
        applyTheaterMode();
    });
    copyLinkBtn.addEventListener('click', async () => {
        if (!currentItem) return;
        try {
            await navigator.clipboard.writeText(currentItem.src);
            showToast('Stream URL copied');
        } catch {
            showToast('Could not copy URL');
        }
    });
    closePlayerBtn.addEventListener('click', closePlayer);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement?.tagName;
        const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';

        if (e.key === 'Escape') {
            if (!customModal.hidden) closeCustomModal();
            else if (!playerSection.hidden) closePlayer();
            return;
        }

        if (isTyping) return;

        if (e.key === '/') {
            e.preventDefault();
            searchInput.focus();
        } else if (!playerSection.hidden && e.key === 'ArrowLeft') {
            stepChannel(-1);
        } else if (!playerSection.hidden && e.key === 'ArrowRight') {
            stepChannel(1);
        }
    });

    // Initial render
    updateCounts();
    renderRecent();
    renderGrid();
});
