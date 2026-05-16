---
title: Unable to build interactive viewer
type: issue
slug: issue-1085
createdAt: '2024-11-27T18:57:20Z'
number: 1085
state: open
labels: []
author: rezajebeli97
assignees: []
comments: 1
created_at: '2024-11-27T18:57:20Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1085'
---
# Unable to build interactive viewer

**State**: open | **Labels**: none
**Author**: rezajebeli97 | **Comments**: 1

Running
```
sudo apt install -y libglew-dev libassimp-dev libboost-all-dev libgtk-3-dev libopencv-dev libglfw3-dev libavdevice-dev libavcodec-dev libeigen3-dev libxxf86vm-dev libembree-dev
cd SIBR_viewers
cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release # add -G Ninja to build faster
cmake --build build -j24 --target install
```

I got 
```
gmake[1]: *** [CMakeFiles/Makefile2:1239: src/core/video/CMakeFiles/sibr_video.dir/all] Error 2
gmake[1]: *** Waiting for unfinished jobs....
In file included from /home/r00920041/gaussian-splatting/SIBR_viewers/src/core/assets/InputCamera.cpp:18:
In copy constructor ‘picojson::value::value(const picojson::value&)’,
    inlined from ‘void __gnu_cxx::new_allocator<_Tp>::construct(_Up*, _Args&& ...) [with _Up = picojson::value; _Args = {picojson::value}; _Tp = picojson::value]’ at /usr/include/c++/11/ext/new_allocator.h:162:4,
    inlined from ‘static void std::allocator_traits<std::allocator<_CharT> >::construct(std::allocator_traits<std::allocator<_CharT> >::allocator_type&, _Up*, _Args&& ...) [with _Up = picojson::value; _Args = {picojson::value}; _Tp = picojson::value]’ at /usr/include/c++/11/bits/alloc_traits.h:516:17,
    inlined from ‘std::vector<_Tp, _Alloc>::reference std::vector<_Tp, _Alloc>::emplace_back(_Args&& ...) [with _Args = {picojson::value}; _Tp = picojson::value; _Alloc = std::allocator<picojson::value>]’ at /usr/include/c++/11/bits/vector.tcc:115:30,
    inlined from ‘void std::vector<_Tp, _Alloc>::push_back(std::vector<_Tp, _Alloc>::value_type&&) [with _Tp = picojson::value; _Alloc = std::allocator<picojson::value>]’ at /usr/include/c++/11/bits/stl_vector.h:1204:21,
    inlined from ‘bool picojson::default_parse_context::parse_array_item(picojson::input<Iter>&, size_t) [with Iter = std::istreambuf_iterator<char, std::char_traits<char> >]’ at /home/r00920041/gaussian-splatting/SIBR_viewers/extlibs/picojson/picojson/picojson.hpp:858:18,
    inlined from ‘bool picojson::_parse_array(Context&, picojson::input<Iter>&) [with Context = picojson::default_parse_context; Iter = std::istreambuf_iterator<char, std::char_traits<char> >]’ at /home/r00920041/gaussian-splatting/SIBR_viewers/extlibs/picojson/picojson/picojson.hpp:700:33,
    inlined from ‘bool picojson::_parse_array(Context&, picojson::input<Iter>&) [with Context = picojson::default_parse_context; Iter = std::istreambuf_iterator<char, std::char_traits<char> >]’ at /home/r00920041/gaussian-splatting/SIBR_viewers/extlibs/picojson/picojson/picojson.hpp:691:58,
    inlined from ‘bool picojson::_parse(Context&, picojson::input<Iter>&) [with Context = picojson::default_parse_context; Iter = std::istreambuf_iterator<char, std::char_traits<char> >]’ at /home/r00920041/gaussian-splatting/SIBR_viewers/extlibs/picojson/picojson/picojson.hpp:767:26:
/home/r00920041/gaussian-splatting/SIBR_viewers/extlibs/picojson/picojson/picojson.hpp:250:10: warning: ‘<unnamed>.picojson::value::u_’ may be used uninitialized [-Wmaybe-uninitialized]
  250 |       u_ = x.u_;
      |       ~~~^~~~~~
In file included from /home/r00920041/gaussian-splatting/SIBR_viewers/src/core/assets/InputCamera.cpp:18:
/home/r00920041/gaussian-splatting/SIBR_viewers/extlibs/picojson/picojson/picojson.hpp: In function ‘bool picojson::_parse(Context&, picojson::input<Iter>&) [with Context = picojson::default_parse_context; Iter = std::istreambuf_iterator<char, std::char_traits<char> >]’:
/home/r00920041/gaussian-splatting/SIBR_viewers/extlibs/picojson/picojson/picojson.hpp:858:19: note: ‘<anonymous>’ declared here
  858 |       a.push_back(value());
      |                   ^~~~~~~
[ 43%] Linking CXX shared library libsibr_assets.so
[ 43%] Built target sibr_assets
gmake: *** [Makefile:136: all] Error 2
```


My OS is Ubuntu 22.04. Any idea how to fix this issue?

