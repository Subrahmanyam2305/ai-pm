---
title: Error reported for Build of SIBR Viewers in ubuntu 20.04.
type: issue
slug: issue-636
createdAt: '2024-01-26T08:28:34Z'
number: 636
state: closed
labels: []
author: vamWu
assignees: []
comments: 9
created_at: '2024-01-26T08:28:34Z'
closed_at: '2024-02-13T10:00:02Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/636'
---
# Error reported for Build of SIBR Viewers in ubuntu 20.04.

**State**: closed | **Labels**: none
**Author**: vamWu | **Comments**: 9

Thank you for your outstanding work and open source contributions.

My system is ubuntu 20.04 and I have installed embree-3.8.0 with the following command.
sudo apt install -y libglew-dev libassimp-dev libboost-all-dev libgtk-3-dev libopencv-dev libglfw3-dev libavdevice-dev libavcodec-dev libeigen3-dev libxxf86vm-dev libembree-dev
the result is
Reading state information... Done
libavcodec-dev is already the newest version (7:4.2.7-0ubuntu0.1).
libavdevice-dev is already the newest version (7:4.2.7-0ubuntu0.1).
libxxf86vm-dev is already the newest version (1:1.1.4-1build1).
libassimp-dev is already the newest version (5.0.1~ds0-1build1).
libboost-all-dev is already the newest version (1.71.0.0ubuntu2).
libeigen3-dev is already the newest version (3.3.7-2).
libembree-dev is already the newest version (3.8.0+dfsg-1).
libglew-dev is already the newest version (2.1.0-4).
libglfw3-dev is already the newest version (3.3.2-1).
libopencv-dev is already the newest version (4.2.0+dfsg-5).
libgtk-3-dev is already the newest version (3.24.20-0ubuntu1.1).

But it always reports WARNING when building against SIBR Viewers:
"
ASSIMP DIR ASSIMP_DIR
-- Found ASSIMP: /usr/include
-- Found FFMPEG: /usr/include/x86_64-linux-gnu
CMake Warning at cmake/linux/dependencies.cmake:127 (find_package):
By not providing "Findembree.cmake" in CMAKE_MODULE_PATH this project has
asked CMake to find a package configuration file provided by "embree", but
CMake did not find one.

Could not find a package configuration file provided by "embree" (requested
version 3.0) with any of the following names:

embreeConfig.cmake
embree-config.cmake
Add the installation prefix of "embree" to CMAKE_PREFIX_PATH or set
"embree_DIR" to a directory containing one of the above files. If "embree"
provides a separate development package or SDK, be sure it has been
installed.
Call Stack (most recent call first):
cmake/linux/include_once.cmake:20 (include)
src/CMakeLists.txt:46 (include_once)

"

Can you please tell me how to modify the dependencies.cmake as I have observed that embree is defined here. Or any other to modify. Thanks for your time and help!


