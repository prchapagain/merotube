#include "M3UParser.h"

#include <QCryptographicHash>
#include <QFile>
#include <QRegularExpression>
#include <QTextStream>

namespace merotube {

namespace {
QString makeId(const QString& url) {
    const auto hash = QCryptographicHash::hash(url.toUtf8(), QCryptographicHash::Sha1).toHex();
    return QString::fromLatin1(hash.left(12));
}
} // namespace

QList<Channel> M3UParser::parseText(const QString& content, const QString& defaultCategory) {
    QList<Channel> channels;
    const QStringList lines = content.split(QRegularExpression(R"(\r?\n)"), Qt::SkipEmptyParts);

    static const QRegularExpression logoRe(R"(tvg-logo=\"([^\"]*)\")", QRegularExpression::CaseInsensitiveOption);
    static const QRegularExpression groupRe(R"(group-title=\"([^\"]*)\")", QRegularExpression::CaseInsensitiveOption);

    QString pendingTitle;
    QString pendingLogo;
    QString pendingGroup;

    for (const QString& rawLine : lines) {
        const QString line = rawLine.trimmed();
        if (line.isEmpty()) {
            continue;
        }
        if (line.startsWith("#EXTINF:")) {
            const auto logoMatch = logoRe.match(line);
            pendingLogo = logoMatch.hasMatch() ? logoMatch.captured(1) : QString();

            const auto groupMatch = groupRe.match(line);
            pendingGroup = groupMatch.hasMatch() && !groupMatch.captured(1).isEmpty()
                               ? groupMatch.captured(1)
                               : defaultCategory;

            const qsizetype commaIdx = line.lastIndexOf(',');
            pendingTitle = (commaIdx != -1) ? line.mid(commaIdx + 1).trimmed() : QStringLiteral("Unnamed Stream");
            continue;
        }
        if (line.startsWith('#')) {
            continue;
        }

        Channel ch;
        ch.id = makeId(line);
        ch.url = line;
        ch.title = pendingTitle.isEmpty() ? line.section('/', -1) : pendingTitle;
        ch.logoUrl = pendingLogo;
        ch.category = pendingGroup.isEmpty() ? defaultCategory : pendingGroup;
        ch.isLive = line.contains(".m3u8", Qt::CaseInsensitive);
        channels.push_back(ch);

        pendingTitle.clear();
        pendingLogo.clear();
        pendingGroup.clear();
    }

    return channels;
}

QList<Channel> M3UParser::parseFile(const QString& filePath, const QString& defaultCategory) {
    QFile file(filePath);
    if (!file.open(QIODevice::ReadOnly | QIODevice::Text)) {
        return {};
    }
    QTextStream in(&file);
    return parseText(in.readAll(), defaultCategory);
}

} // namespace merotube
