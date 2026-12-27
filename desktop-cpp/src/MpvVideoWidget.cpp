#include "MpvVideoWidget.h"

#include <QResizeEvent>
#include <QVBoxLayout>
#include <cstdint>

namespace merotube {

MpvVideoWidget::MpvVideoWidget(QWidget* parent)
    : QWidget(parent) {
    setStyleSheet("background-color: #05070c;");

    auto* layout = new QVBoxLayout(this);
    layout->setContentsMargins(0, 0, 0, 0);

    m_surface = new QWidget(this);
    m_surface->setAttribute(Qt::WA_NativeWindow);
    m_surface->setAttribute(Qt::WA_DontCreateNativeAncestors);
    m_surface->setStyleSheet("background-color: #000000;");
    layout->addWidget(m_surface);

    // Persistent MeroTube side logo watermark at 80% opacity (visible in fullscreen)
    m_watermark = new QLabel(this);
    m_watermark->setText(
        R"(<span style="color:rgba(255,255,255,0.80);">Mero</span><span style="color:rgba(255,77,109,0.80);">Tube</span>)"
    );
    m_watermark->setAttribute(Qt::WA_TransparentForMouseEvents);
    m_watermark->setStyleSheet(
        "QLabel {"
        "  background: transparent;"
        "  border: none;"
        "  padding: 2px 4px;"
        "  font-size: 16px;"
        "  font-weight: 800;"
        "}"
    );
    m_watermark->adjustSize();
    m_watermark->raise();

    initMpv();
    positionWatermark();
}

MpvVideoWidget::~MpvVideoWidget() {
    if (m_mpv) {
        mpv_terminate_destroy(m_mpv);
        m_mpv = nullptr;
    }
}

void MpvVideoWidget::initMpv() {
    m_mpv = mpv_create();
    if (!m_mpv) {
        emit playbackError("Failed to initialize libmpv.");
        return;
    }

    int64_t wid = static_cast<int64_t>(m_surface->winId());
    mpv_set_option(m_mpv, "wid", MPV_FORMAT_INT64, &wid);
    mpv_set_option_string(m_mpv, "hwdec", "auto-safe");
    mpv_set_option_string(m_mpv, "vo", "gpu");
    mpv_set_option_string(m_mpv, "keep-open", "yes");
    mpv_set_option_string(m_mpv, "osc", "no");

    if (mpv_initialize(m_mpv) < 0) {
        emit playbackError("libmpv initialization failed.");
        mpv_terminate_destroy(m_mpv);
        m_mpv = nullptr;
    }
}

void MpvVideoWidget::playUrl(const QString& url) {
    if (!m_mpv || url.trimmed().isEmpty()) {
        return;
    }
    const QByteArray utf8Url = url.toUtf8();
    const char* cmd[] = {"loadfile", utf8Url.constData(), "replace", nullptr};
    mpv_command_async(m_mpv, 0, cmd);
    mpv_set_property_string(m_mpv, "pause", "no");
    m_watermark->raise();
}

void MpvVideoWidget::stop() {
    if (!m_mpv) {
        return;
    }
    const char* cmd[] = {"stop", nullptr};
    mpv_command_async(m_mpv, 0, cmd);
}

void MpvVideoWidget::togglePause() {
    if (!m_mpv) {
        return;
    }
    const char* cmd[] = {"cycle", "pause", nullptr};
    mpv_command_async(m_mpv, 0, cmd);
}

void MpvVideoWidget::setVolume(int volume) {
    if (!m_mpv) {
        return;
    }
    double vol = static_cast<double>(qBound(0, volume, 100));
    mpv_set_property_async(m_mpv, 0, "volume", MPV_FORMAT_DOUBLE, &vol);
}

void MpvVideoWidget::toggleMute() {
    if (!m_mpv) {
        return;
    }
    const char* cmd[] = {"cycle", "mute", nullptr};
    mpv_command_async(m_mpv, 0, cmd);
}

void MpvVideoWidget::resizeEvent(QResizeEvent* event) {
    QWidget::resizeEvent(event);
    positionWatermark();
}

void MpvVideoWidget::mouseDoubleClickEvent(QMouseEvent* event) {
    QWidget::mouseDoubleClickEvent(event);
    m_fullscreen = !m_fullscreen;
    emit fullscreenToggled(m_fullscreen);
}

void MpvVideoWidget::positionWatermark() {
    if (!m_watermark) {
        return;
    }
    const int margin = 22;
    const int x = qMax(margin, width() - m_watermark->width() - margin);
    const int y = qMax(margin, height() - m_watermark->height() - margin);
    m_watermark->move(x, y);
    m_watermark->raise();
}

} // namespace merotube
