#pragma once

#include <QLabel>
#include <QWidget>
#include <mpv/client.h>

namespace merotube {

class MpvVideoWidget : public QWidget {
    Q_OBJECT

public:
    explicit MpvVideoWidget(QWidget* parent = nullptr);
    ~MpvVideoWidget() override;

    void playUrl(const QString& url);
    void stop();
    void togglePause();
    void setVolume(int volume);
    void toggleMute();
    bool isFullscreenMode() const { return m_fullscreen; }

signals:
    void fullscreenToggled(bool fullscreen);
    void playbackError(const QString& message);

protected:
    void resizeEvent(QResizeEvent* event) override;
    void mouseDoubleClickEvent(QMouseEvent* event) override;

private:
    void initMpv();
    void positionWatermark();

    mpv_handle* m_mpv = nullptr;
    QWidget* m_surface = nullptr;
    QLabel* m_watermark = nullptr;
    bool m_fullscreen = false;
};

} // namespace merotube
