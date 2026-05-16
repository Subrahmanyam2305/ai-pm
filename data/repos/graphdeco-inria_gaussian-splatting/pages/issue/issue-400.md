---
title: 'SIBR Viewer: cmake build failed'
type: issue
slug: issue-400
createdAt: '2023-10-27T11:00:42Z'
number: 400
state: open
labels: []
author: Neo-OuO
assignees: []
comments: 5
created_at: '2023-10-27T11:00:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/400'
---
# SIBR Viewer: cmake build failed

**State**: open | **Labels**: none
**Author**: Neo-OuO | **Comments**: 5

I met with some errors when I build the SIBR Viewer

Enviroment：
- in docker `nvidia/cuda:11.6.2-devel-ubuntu20.04`
- `Ubuntu 20.04`
- `gcc version 11.4.0`
-  `cmake version 3.22.1`

```
[ 88%] Linking CXX executable SIBR_texturedMesh_app
/usr/bin/ld: CMakeFiles/SIBR_texturedMesh_app.dir/main.cpp.o: in function `findCaprealMesh(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)':
/root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:41: undefined reference to `sibr::fileExists(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:43: undefined reference to `sibr::fileExists(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:46: undefined reference to `sibr::fileExists(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:47: undefined reference to `sibr::LogExit::LogExit()'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:47: undefined reference to `sibr::LogExit::operator<<=(std::ostream const&)'
/usr/bin/ld: CMakeFiles/SIBR_texturedMesh_app.dir/main.cpp.o: in function `findCaprealTexture(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)':
/root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:58: undefined reference to `sibr::fileExists(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:60: undefined reference to `sibr::fileExists(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:62: undefined reference to `sibr::fileExists(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:64: undefined reference to `sibr::fileExists(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:65: undefined reference to `sibr::LogExit::LogExit()'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/projects/basic/apps/texturedMesh/main.cpp:65: undefined reference to `sibr::LogExit::operator<<=(std::ostream const&)'
/usr/bin/ld: CMakeFiles/SIBR_texturedMesh_app.dir/main.cpp.o: in function `sibr::Texture2D<unsigned char, 3u>::~Texture2D()':
/root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Texture.hpp:855: undefined reference to `sibr::LogExit::LogExit()'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Texture.hpp:855: undefined reference to `sibr::LogExit::operator<<=(std::ostream const&)'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Texture.hpp:857: undefined reference to `sibr::LogExit::LogExit()'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Texture.hpp:857: undefined reference to `sibr::LogExit::operator<<=(std::ostream const&)'
/usr/bin/ld: CMakeFiles/SIBR_texturedMesh_app.dir/main.cpp.o: in function `sibr::Window::texture(unsigned int) const':
/root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Window.hpp:230: undefined reference to `sibr::LogExit::LogExit()'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Window.hpp:230: undefined reference to `sibr::LogExit::operator<<=(std::ostream const&)'
/usr/bin/ld: CMakeFiles/SIBR_texturedMesh_app.dir/main.cpp.o: in function `sibr::Window::handle(unsigned int) const':
/root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Window.hpp:234: undefined reference to `sibr::LogExit::LogExit()'
/usr/bin/ld: /root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Window.hpp:234: undefined reference to `sibr::LogExit::operator<<=(std::ostream const&)'
/usr/bin/ld: CMakeFiles/SIBR_texturedMesh_app.dir/main.cpp.o: in function `sibr::Image<unsigned char, 3u>::loadByteStream(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&, bool)':
/root/gaussian_splatting/SIBR_viewers/src/./core/graphics/Image.hpp:880: undefined reference to `sibr::ByteStream::load(std::__cxx11::basic_string<char, std::char_traits<char>, std::allocator<char> > const&)'
```

Please let me know if you need more information, I would be more than appreciated if you can help me.
