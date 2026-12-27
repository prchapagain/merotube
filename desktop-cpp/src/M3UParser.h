#pragma once

#include "Channel.h"
#include <QList>
#include <QString>

namespace merotube {

class M3UParser {
public:
    static QList<Channel> parseText(const QString& content, const QString& defaultCategory = "Custom");
    static QList<Channel> parseFile(const QString& filePath, const QString& defaultCategory = "Custom");
};

} // namespace merotube
