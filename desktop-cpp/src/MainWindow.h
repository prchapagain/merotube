#pragma once

#include "Channel.h"
#include "MpvVideoWidget.h"

#include <QLabel>
#include <QLineEdit>
#include <QListWidget>
#include <QMainWindow>
#include <QNetworkAccessManager>
#include <QPushButton>
#include <QSet>
#include <QSlider>

namespace merotube {

class MainWindow : public QMainWindow {
    Q_OBJECT

public:
    explicit MainWindow(QWidget* parent = nullptr);

private slots:
    void onSearchChanged(const QString& text);
    void onCategoryChanged(int row);
    void onChannelActivated(QListWidgetItem* item);
    void onImportM3uFile();
    void onLoadPublicNepal();
    void onLoadPublicIndia();
    void onAddStreamUrl();
    void onToggleFavorite();
    void onStepChannel(int delta);
    void onToggleFullscreen();

private:
    void buildUi();
    void applyDarkTheme();
    void seedDefaultChannels();
    void loadFavorites();
    void saveFavorites();
    void refreshChannelList();
    void playChannel(const Channel& channel);
    void fetchPublicPlaylist(const QString& url, const QString& label);
    void updateFavoriteButton();

    QList<Channel> m_channels;
    QSet<QString> m_favorites;
    QString m_activeCategory = "All";
    QString m_searchQuery;
    QString m_currentChannelId;

    MpvVideoWidget* m_video = nullptr;
    QWidget* m_sidebar = nullptr;
    QWidget* m_controlsBar = nullptr;
    QListWidget* m_categoryList = nullptr;
    QListWidget* m_channelList = nullptr;
    QLineEdit* m_searchInput = nullptr;
    QLabel* m_nowPlayingLabel = nullptr;
    QPushButton* m_favButton = nullptr;
    QPushButton* m_fullscreenButton = nullptr;
    QSlider* m_volumeSlider = nullptr;
    QNetworkAccessManager* m_network = nullptr;
};

} // namespace merotube
