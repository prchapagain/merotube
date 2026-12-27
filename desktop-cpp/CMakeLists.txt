cmake_minimum_required(VERSION 3.16)
project(MeroTubeDesktop VERSION 2.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_AUTOMOC ON)

find_package(Qt6 REQUIRED COMPONENTS Widgets Network)
find_package(PkgConfig REQUIRED)
pkg_check_modules(MPV REQUIRED IMPORTED_TARGET mpv)

add_executable(merotube-desktop
    src/main.cpp
    src/Channel.h
    src/M3UParser.h
    src/M3UParser.cpp
    src/MpvVideoWidget.h
    src/MpvVideoWidget.cpp
    src/MainWindow.h
    src/MainWindow.cpp
)

target_link_libraries(merotube-desktop PRIVATE
    Qt6::Widgets
    Qt6::Network
    PkgConfig::MPV
)

target_include_directories(merotube-desktop PRIVATE src)
