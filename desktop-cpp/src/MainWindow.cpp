#include "MainWindow.h"
#include "M3UParser.h"

#include <QFileDialog>
#include <QHBoxLayout>
#include <QInputDialog>
#include <QMessageBox>
#include <QNetworkReply>
#include <QNetworkRequest>
#include <QSettings>
#include <QShortcut>
#include <QSplitter>
#include <QStatusBar>
#include <QUrl>
#include <QVBoxLayout>

namespace merotube {

MainWindow::MainWindow(QWidget* parent)
    : QMainWindow(parent),
      m_network(new QNetworkAccessManager(this)) {
    setWindowTitle("MeroTube — Nepali Live TV & IPTV Player");
    resize(1240, 740);

    seedDefaultChannels();
    loadFavorites();
    buildUi();
    applyDarkTheme();
    refreshChannelList();
}

void MainWindow::seedDefaultChannels() {
    m_channels = {
        {"np-kantipur", "Kantipur HD", "Nepali TV", "https://ktvhdsg.ekantipur.com:8443/high_quality_85840165/hd/playlist.m3u8", "", true},
        {"np-divya", "Divya Darshan TV HD", "Nepali TV", "https://live.divyadarshantv.com/hls/0/stream.m3u8", "", true},
        {"np-capital", "Capital TV HD", "Nepali TV", "https://streaming.tvnepal.com:19360/capitaltv/capitaltv.m3u8", "", true},
        {"np-nepal-1", "Nepal 1", "Nepali TV", "https://cdn.pishow.tv/ott/live/1490/master.m3u8", "", true},
        {"np-ray", "Ray TV HD", "Nepali TV", "https://streaming.tvnepal.com:19360/raynewsdaily/720p.m3u8", "", true},
        {"np-tv-today", "TV Today Janakpur", "Nepali TV", "https://tvtoday.rpmc.com.np/hls/bipashatech/1_2/index.m3u8", "", true},
        {"np-angel", "Angel TV Nepal", "Nepali TV", "https://janya-digimix.akamaized.net/vglive-sk-109639/nepali/ngrp:angelnepali_all/playlist.m3u8", "", true},
        {"np-yrf-np", "YRF Music Nepal", "Nepali TV", "https://vidaa.kableone.com/hls/live/2111218/YrfMusic/1.m3u8", "", true},
        {"hi-and-tv", "&TV International", "Hindi & Global", "https://3f56f997.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9BbmRUVl9ITFM/playlist.m3u8", "", true},
        {"hi-colors", "Colors", "Hindi & Global", "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/sg/YuppTV/ColorsAPAC.m3u8", "", true},
        {"hi-colors-cineplex", "Colors Cineplex", "Hindi & Global", "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/gb/YuppTV/ColorsCineplexUK.m3u8", "", true},
        {"hi-b4u-movies", "B4U Movies", "Hindi & Global", "https://cdn.pishow.tv/ott/live/419/master.m3u8", "", true},
        {"hi-b4u-kadak", "B4U Kadak", "Hindi & Global", "https://cdn.pishow.tv/ott/live/227/master.m3u8", "", true},
        {"hi-alltimemovies", "All Time Movies", "Hindi & Global", "https://fta.ektv.in/live/54/54_0.m3u8", "", true},
        {"hi-dangal-2", "Dangal 2", "Hindi & Global", "https://live-dangal2.akamaized.net/liveabr/playlist.m3u8", "", true},
        {"hi-dd-national", "DD National HD", "Hindi & Global", "https://fta.ektv.in/live/15/master.m3u8", "", true},
        {"hi-e24", "E 24", "Hindi & Global", "https://amg13643-amg13643c2-amgplt0016.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg13643-amg13643c2-amgplt0016/playlist.m3u8", "", true},
        {"hi-epic-bharat", "Epic Bharat", "Hindi & Global", "https://fta.ektv.in/live/471/master.m3u8", "", true},
        {"hi-zoom", "ZOOM TV", "Hindi & Global", "https://pubads.g.doubleclick.net/ssai/event/JCAm25qkRXiKcK1AJMlvKQ/master.m3u8", "", true},
        {"hi-yrf", "YRF Music HD", "Hindi & Global", "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01412-xiaomiasia-yrfmusic-xiaomi/playlist.m3u8", "", true},
        {"hi-7x-music", "7X Music", "Hindi & Global", "https://7xshreeshyam.akamaized.net/7XPunjabi/index.m3u8", "", true},
        {"hi-balle-balle", "Balle Balle HD", "Hindi & Global", "https://mcncdndigital.com/BalleBalle/livestream/playlist.m3u8", "", true},
        {"hi-boogle-bollywood", "Boogle Bollywood", "Hindi & Global", "https://yuppnimrestreammum.akamaized.net/181224/smil:bogglebollywood.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b", "", true},
        {"hi-bollywood-masala", "Bollywood Masala", "Hindi & Global", "https://lamhas.net/bollywoodmasala/index.m3u8", "", true},
        {"hi-bollygold", "Bollygold", "Hindi & Global", "https://jmp2.uk/stvp-IN4000600Q", "", true},
        {"hi-ctv-india", "CTV Music", "Hindi & Global", "https://stream.ottlive.co.in/ctv/index.m3u8", "", true},
        {"hi-mtv", "MTV India", "Hindi & Global", "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:mtvindia.smil/playlist.m3u8", "", true},
        {"hi-aajtak", "Aaj Tak HD", "Hindi & Global", "https://feeds.intoday.in/aajtak/api/aajtakhd/master.m3u8", "", true},
        {"hi-abpnews", "ABP News", "Hindi & Global", "https://abpmitv.akamaized.net/hls/live/2042842/abpnews/master.m3u8", "", true},
        {"hi-abpganga", "ABP Ganga", "Hindi & Global", "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/ganga-livetv/master.m3u8", "", true},
        {"hi-alright", "Alright! TV", "Hindi & Global", "https://d3c7vdfq3tyeyw.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/rusk_media/v1/channel/ruskmedia/germane.m3u8", "", true},
        {"hi-anjan", "Anjan TV", "Hindi & Global", "https://anjan.vstream.online/anjanorg/ngrp:anjan_hdall/playlist.m3u8", "", true},
        {"hi-aastha", "Aastha HD", "Hindi & Global", "https://aasthaott.akamaized.net/110923/smil:aasthatv.smil/index.m3u8", "", true},
        {"hi-aastha-bhajan", "Aastha Bhajan", "Hindi & Global", "https://d2lk5u59tns74c.cloudfront.net/out/v1/218f9e64bdce42369500e93cff50572f/index.m3u8", "", true},
        {"hi-the-q", "The Q", "Hindi & Global", "https://familyhls.avatv.live/hls/stream.m3u8", "", true},
        {"hi-discovery", "Discovery Hindi", "Hindi & Global", "https://denver1769.pages.dev/Discovery/discovery_hd_hindi.m3u8", "", true},
    };
}

void MainWindow::loadFavorites() {
    QSettings settings("PRChapagain", "MeroTubeDesktop");
    const QStringList list = settings.value("favorites").toStringList();
    m_favorites = QSet<QString>(list.cbegin(), list.cend());
}

void MainWindow::saveFavorites() {
    QSettings settings("PRChapagain", "MeroTubeDesktop");
    settings.setValue("favorites", QStringList(m_favorites.cbegin(), m_favorites.cend()));
}

void MainWindow::buildUi() {
    auto* central = new QWidget(this);
    auto* rootLayout = new QHBoxLayout(central);
    rootLayout->setContentsMargins(0, 0, 0, 0);
    rootLayout->setSpacing(0);

    // Sidebar
    m_sidebar = new QWidget(central);
    m_sidebar->setObjectName("sidebar");
    m_sidebar->setMinimumWidth(280);
    m_sidebar->setMaximumWidth(360);
    auto* sideLayout = new QVBoxLayout(m_sidebar);
    sideLayout->setContentsMargins(14, 16, 14, 14);
    sideLayout->setSpacing(10);

    auto* brand = new QLabel(
        R"(<span style="font-size:20px;font-weight:800;color:#f3f5fa;">Mero</span><span style="font-size:20px;font-weight:800;color:#ff3b5c;">Tube</span>)"
    );
    sideLayout->addWidget(brand);

    m_searchInput = new QLineEdit(m_sidebar);
    m_searchInput->setPlaceholderText("Search channels... (/)");
    m_searchInput->setClearButtonEnabled(true);
    sideLayout->addWidget(m_searchInput);

    m_categoryList = new QListWidget(m_sidebar);
    m_categoryList->setMaximumHeight(165);
    m_categoryList->addItems({"All", "Nepali TV", "Hindi & Global", "Favorites", "Custom"});
    m_categoryList->setCurrentRow(0);
    sideLayout->addWidget(m_categoryList);

    m_channelList = new QListWidget(m_sidebar);
    sideLayout->addWidget(m_channelList, 1);

    auto* actionsRow1 = new QHBoxLayout();
    auto* importBtn = new QPushButton("Import M3U", m_sidebar);
    auto* addUrlBtn = new QPushButton("+ Add URL", m_sidebar);
    actionsRow1->addWidget(importBtn);
    actionsRow1->addWidget(addUrlBtn);
    sideLayout->addLayout(actionsRow1);

    auto* actionsRow2 = new QHBoxLayout();
    auto* npBtn = new QPushButton("Nepal IPTV", m_sidebar);
    auto* inBtn = new QPushButton("India IPTV", m_sidebar);
    actionsRow2->addWidget(npBtn);
    actionsRow2->addWidget(inBtn);
    sideLayout->addLayout(actionsRow2);

    // Video Area
    auto* playerArea = new QWidget(central);
    auto* playerLayout = new QVBoxLayout(playerArea);
    playerLayout->setContentsMargins(0, 0, 0, 0);
    playerLayout->setSpacing(0);

    m_video = new MpvVideoWidget(playerArea);
    playerLayout->addWidget(m_video, 1);

    m_controlsBar = new QWidget(playerArea);
    m_controlsBar->setObjectName("controlsBar");
    auto* ctrlLayout = new QHBoxLayout(m_controlsBar);
    ctrlLayout->setContentsMargins(14, 10, 14, 10);
    ctrlLayout->setSpacing(10);

    m_nowPlayingLabel = new QLabel("Pick a channel to start watching", m_controlsBar);
    m_nowPlayingLabel->setStyleSheet("font-weight: 700; font-size: 14px;");
    ctrlLayout->addWidget(m_nowPlayingLabel, 1);

    auto* prevBtn = new QPushButton("Prev", m_controlsBar);
    auto* playPauseBtn = new QPushButton("Play / Pause", m_controlsBar);
    auto* nextBtn = new QPushButton("Next", m_controlsBar);
    m_favButton = new QPushButton("Favorite", m_controlsBar);
    auto* muteBtn = new QPushButton("Mute", m_controlsBar);
    m_volumeSlider = new QSlider(Qt::Horizontal, m_controlsBar);
    m_volumeSlider->setRange(0, 100);
    m_volumeSlider->setValue(85);
    m_volumeSlider->setFixedWidth(96);
    m_fullscreenButton = new QPushButton("Fullscreen", m_controlsBar);

    ctrlLayout->addWidget(prevBtn);
    ctrlLayout->addWidget(playPauseBtn);
    ctrlLayout->addWidget(nextBtn);
    ctrlLayout->addWidget(m_favButton);
    ctrlLayout->addWidget(muteBtn);
    ctrlLayout->addWidget(m_volumeSlider);
    ctrlLayout->addWidget(m_fullscreenButton);

    playerLayout->addWidget(m_controlsBar);

    rootLayout->addWidget(m_sidebar);
    rootLayout->addWidget(playerArea, 1);
    setCentralWidget(central);

    // Signals
    connect(m_searchInput, &QLineEdit::textChanged, this, &MainWindow::onSearchChanged);
    connect(m_categoryList, &QListWidget::currentRowChanged, this, &MainWindow::onCategoryChanged);
    connect(m_channelList, &QListWidget::itemActivated, this, &MainWindow::onChannelActivated);
    connect(m_channelList, &QListWidget::itemClicked, this, &MainWindow::onChannelActivated);

    connect(importBtn, &QPushButton::clicked, this, &MainWindow::onImportM3uFile);
    connect(addUrlBtn, &QPushButton::clicked, this, &MainWindow::onAddStreamUrl);
    connect(npBtn, &QPushButton::clicked, this, &MainWindow::onLoadPublicNepal);
    connect(inBtn, &QPushButton::clicked, this, &MainWindow::onLoadPublicIndia);

    connect(prevBtn, &QPushButton::clicked, this, [this]() { onStepChannel(-1); });
    connect(nextBtn, &QPushButton::clicked, this, [this]() { onStepChannel(1); });
    connect(playPauseBtn, &QPushButton::clicked, m_video, &MpvVideoWidget::togglePause);
    connect(muteBtn, &QPushButton::clicked, m_video, &MpvVideoWidget::toggleMute);
    connect(m_volumeSlider, &QSlider::valueChanged, m_video, &MpvVideoWidget::setVolume);
    connect(m_favButton, &QPushButton::clicked, this, &MainWindow::onToggleFavorite);
    connect(m_fullscreenButton, &QPushButton::clicked, this, &MainWindow::onToggleFullscreen);
    connect(m_video, &MpvVideoWidget::fullscreenToggled, this, &MainWindow::onToggleFullscreen);
    connect(m_video, &MpvVideoWidget::playbackError, this, [this](const QString& msg) {
        statusBar()->showMessage(msg, 5000);
    });

    // Keyboard shortcuts
    connect(new QShortcut(QKeySequence(Qt::Key_F), this), &QShortcut::activated, this, &MainWindow::onToggleFullscreen);
    connect(new QShortcut(QKeySequence(Qt::Key_Space), this), &QShortcut::activated, m_video, &MpvVideoWidget::togglePause);
    connect(new QShortcut(QKeySequence(Qt::Key_Slash), this), &QShortcut::activated, m_searchInput, [this]() {
        m_searchInput->setFocus();
    });
    connect(new QShortcut(QKeySequence(Qt::Key_Escape), this), &QShortcut::activated, this, [this]() {
        if (isFullScreen()) {
            onToggleFullscreen();
        }
    });
}

void MainWindow::applyDarkTheme() {
    setStyleSheet(R"(
        QMainWindow, QWidget {
            background-color: #090b12;
            color: #f3f5fa;
            font-family: "Noto Sans Devanagari", "Segoe UI", "Inter", sans-serif;
        }
        #sidebar {
            background-color: #101420;
            border-right: 1px solid rgba(255, 255, 255, 0.08);
        }
        #controlsBar {
            background-color: #101420;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        QLineEdit {
            background-color: #171c2b;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 8px;
            padding: 8px 10px;
            color: #f3f5fa;
        }
        QLineEdit:focus {
            border-color: #00c2ff;
        }
        QListWidget {
            background-color: #131826;
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 8px;
            padding: 4px;
            outline: none;
        }
        QListWidget::item {
            padding: 8px 10px;
            border-radius: 6px;
        }
        QListWidget::item:hover {
            background-color: #1d2538;
        }
        QListWidget::item:selected {
            background-color: #ff3b5c;
            color: #ffffff;
            font-weight: 700;
        }
        QPushButton {
            background-color: #192032;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 8px;
            padding: 7px 12px;
            font-weight: 600;
        }
        QPushButton:hover {
            background-color: #232c45;
            border-color: rgba(255, 255, 255, 0.25);
        }
    )");
}

void MainWindow::onSearchChanged(const QString& text) {
    m_searchQuery = text.trimmed();
    refreshChannelList();
}

void MainWindow::onCategoryChanged(int row) {
    if (row < 0) return;
    if (auto* item = m_categoryList->item(row)) {
        m_activeCategory = item->text();
        refreshChannelList();
    }
}

void MainWindow::refreshChannelList() {
    m_channelList->clear();
    for (const Channel& ch : m_channels) {
        const bool matchesCategory =
            m_activeCategory == "All" ||
            (m_activeCategory == "Favorites" ? m_favorites.contains(ch.id) : ch.category == m_activeCategory);
        if (!matchesCategory) continue;

        if (!m_searchQuery.isEmpty() &&
            !ch.title.contains(m_searchQuery, Qt::CaseInsensitive) &&
            !ch.category.contains(m_searchQuery, Qt::CaseInsensitive)) {
            continue;
        }

        const QString prefix = m_favorites.contains(ch.id) ? "★ " : "";
        auto* item = new QListWidgetItem(prefix + ch.title + "  ·  " + ch.category);
        item->setData(Qt::UserRole, ch.id);
        m_channelList->addItem(item);
    }
}

void MainWindow::onChannelActivated(QListWidgetItem* item) {
    if (!item) return;
    const QString id = item->data(Qt::UserRole).toString();
    for (const Channel& ch : m_channels) {
        if (ch.id == id) {
            playChannel(ch);
            break;
        }
    }
}

void MainWindow::playChannel(const Channel& channel) {
    m_currentChannelId = channel.id;
    m_nowPlayingLabel->setText(channel.title);
    m_video->playUrl(channel.url);
    updateFavoriteButton();
    statusBar()->showMessage("Playing: " + channel.title, 3000);
}

void MainWindow::updateFavoriteButton() {
    const bool isFav = m_favorites.contains(m_currentChannelId);
    m_favButton->setText(isFav ? "★ Saved" : "Favorite");
}

void MainWindow::onToggleFavorite() {
    if (m_currentChannelId.isEmpty()) return;
    if (m_favorites.contains(m_currentChannelId)) {
        m_favorites.remove(m_currentChannelId);
    } else {
        m_favorites.insert(m_currentChannelId);
    }
    saveFavorites();
    updateFavoriteButton();
    refreshChannelList();
}

void MainWindow::onStepChannel(int delta) {
    const int count = m_channelList->count();
    if (count == 0) return;
    int row = m_channelList->currentRow();
    if (row < 0) row = 0;
    else row = (row + delta + count) % count;
    m_channelList->setCurrentRow(row);
    onChannelActivated(m_channelList->item(row));
}

void MainWindow::onToggleFullscreen() {
    if (isFullScreen()) {
        showNormal();
        m_sidebar->show();
        m_controlsBar->show();
        m_fullscreenButton->setText("Fullscreen");
    } else {
        m_sidebar->hide();
        m_controlsBar->hide();
        showFullScreen();
        m_fullscreenButton->setText("Exit");
    }
}

void MainWindow::onImportM3uFile() {
    const QString path = QFileDialog::getOpenFileName(
        this,
        "Import M3U Playlist",
        QString(),
        "Playlists (*.m3u *.m3u8 *.txt);;All Files (*)"
    );
    if (path.isEmpty()) return;

    const auto parsed = M3UParser::parseFile(path, "Custom");
    if (parsed.isEmpty()) {
        QMessageBox::information(this, "MeroTube", "No playable stream URLs found in the selected file.");
        return;
    }
    for (const Channel& ch : parsed) {
        m_channels.push_back(ch);
    }
    refreshChannelList();
    statusBar()->showMessage(QString("Imported %1 streams").arg(parsed.size()), 4000);
}

void MainWindow::onAddStreamUrl() {
    bool ok = false;
    const QString url = QInputDialog::getText(this, "Add Stream URL", "Stream URL (.m3u8, .mp4, rtsp, etc.):", QLineEdit::Normal, "", &ok).trimmed();
    if (!ok || url.isEmpty()) return;

    const QString title = QInputDialog::getText(this, "Stream Name", "Display name:", QLineEdit::Normal, "Custom Stream", &ok).trimmed();
    if (!ok) return;

    Channel ch;
    ch.id = "custom-" + QString::number(m_channels.size() + 1);
    ch.title = title.isEmpty() ? "Custom Stream" : title;
    ch.category = "Custom";
    ch.url = url;
    ch.isLive = url.contains(".m3u8", Qt::CaseInsensitive);
    m_channels.push_back(ch);
    refreshChannelList();
    playChannel(ch);
}

void MainWindow::fetchPublicPlaylist(const QString& url, const QString& label) {
    statusBar()->showMessage("Loading " + label + "...");
    auto* reply = m_network->get(QNetworkRequest(QUrl(url)));
    connect(reply, &QNetworkReply::finished, this, [this, reply, label]() {
        reply->deleteLater();
        if (reply->error() != QNetworkReply::NoError) {
            statusBar()->showMessage("Failed to load " + label + ": " + reply->errorString(), 5000);
            return;
        }
        const auto parsed = M3UParser::parseText(QString::fromUtf8(reply->readAll()), "Custom");
        int added = 0;
        QSet<QString> existingUrls;
        for (const Channel& ch : m_channels) existingUrls.insert(ch.url);
        for (const Channel& ch : parsed) {
            if (!existingUrls.contains(ch.url)) {
                m_channels.push_back(ch);
                existingUrls.insert(ch.url);
                ++added;
            }
        }
        refreshChannelList();
        statusBar()->showMessage(QString("Loaded %1 new channels from %2").arg(added).arg(label), 5000);
    });
}

void MainWindow::onLoadPublicNepal() {
    fetchPublicPlaylist("https://iptv-org.github.io/iptv/countries/np.m3u", "Nepal Public IPTV");
}

void MainWindow::onLoadPublicIndia() {
    fetchPublicPlaylist("https://iptv-org.github.io/iptv/countries/in.m3u", "India Public IPTV");
}

} // namespace merotube
