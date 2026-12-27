#pragma once

#include <QString>

namespace merotube {

struct Channel {
    QString id;
    QString title;
    QString category; // "Nepali TV", "Hindi & Global", "Custom", etc.
    QString url;
    QString logoUrl;
    bool isLive = true;
};

} // namespace merotube
