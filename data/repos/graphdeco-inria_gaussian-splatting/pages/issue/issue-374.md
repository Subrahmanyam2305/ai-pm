---
title: SIBR Viewer build error
type: issue
slug: issue-374
createdAt: '2023-10-22T13:33:52Z'
number: 374
state: closed
labels: []
author: hyoseok1223
assignees: []
comments: 7
created_at: '2023-10-22T13:33:52Z'
closed_at: '2023-10-24T02:53:17Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/374'
---
# SIBR Viewer build error

**State**: closed | **Labels**: none
**Author**: hyoseok1223 | **Comments**: 7

Hi thanks for great project!

Now i build sibr viewer
But when I do below command i met error.
```
cmake --build build -j24 --target install
```
It occur error like below, first i guess it caused by c or c++ compiler problem. 
I use
```
  c-compiler                               1.5.2-h0b41bf4_0 
  cxx-compiler                           1.5.2-hf52228f_0 
  gcc                                           11.4.0-h7baecda_2 
  gcc_impl_linux-64                 11.4.0-h7aa1c59_2 
  gcc_linux-64                          11.4.0-hfd045f2_2 
  gxx                                          11.4.0-h7baecda_2 
  gxx_impl_linux-64                11.4.0-h7aa1c59_2 
  gxx_linux-64                         11.4.0-hfc1ae95_2 
  libgcc-devel_linu~                11.4.0-h922705a_2 
  libsanitizer                             11.4.0-h4dcbe23_2 
  libstdcxx-devel_l~                11.4.0-h922705a_2 
```

Error line is so long, so i can only capture in part.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/90104418/5083132f-b83b-43a4-ba9b-9cfe67a029f3)

```
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h: In instantiation of 'void ImVector<T>::reserve(int) [with T = ImGuiStorage::Pair]':
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1188:180:   required from 'ImVector<T>::value_type* ImVector<T>::insert(const_iterator, const value_type&) [with T = ImGuiStorage::Pair; iterator = ImGuiStorage::Pair*; const_iterator = const ImGuiStorage::Pair*; value_type = ImGuiStorage::Pair]'
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:1547:25:   required from here
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1176:19: error: 'memcpy' was not declared in this scope
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1176:19: note: 'memcpy' is defined in header '<cstring>'; did you forget to '#include <cstring>'?
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h: In instantiation of 'void ImVector<T>::reserve(int) [with T = ImGuiTextFilter::TextRange]':
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1168:92:   required from 'void ImVector<T>::resize(int) [with T = ImGuiTextFilter::TextRange]'
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:1650:15:   required from here
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1176:19: error: 'memcpy' was not declared in this scope
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1176:19: note: 'memcpy' is defined in header '<cstring>'; did you forget to '#include <cstring>'?
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h: In instantiation of 'void ImVector<T>::reserve(int) [with T = unsigned int]':
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1183:89:   required from 'void ImVector<T>::push_back(const value_type&) [with T = unsigned int; value_type = unsigned int]'
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:1893:22:   required from here
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1176:19: error: 'memcpy' was not declared in this scope
/home/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.h:1176:19: note: 'memcpy' is defined in header '<cstring>'; did you forget to '#include <cstring>'?
```
