---
title: SIBR build error (Ubuntu 22.04) with ImGui
type: issue
slug: issue-863
createdAt: '2024-06-21T18:14:28Z'
number: 863
state: open
labels: []
author: ChaerinMin
assignees: []
comments: 6
created_at: '2024-06-21T18:14:28Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/863'
---
# SIBR build error (Ubuntu 22.04) with ImGui

**State**: open | **Labels**: none
**Author**: ChaerinMin | **Comments**: 6

Thank you for your great work. 
When I did `cmake --build build -j24 --target install`, it gave this errors that looks related to ImGui and failed😭
Does anyone have some issue?
I'm gcc 10.5, g++ 10.5, GeForce RTX 3090, cmake 3.22
Many thanks

/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:8237:6: note: 'ImGui::TreeNode' declared here
 8237 | bool ImGui::TreeNode(const char* label)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13237:20: error: 'TreePop' is not a member of 'ImGui'; did you mean 'ImGui::TreePop'?
13237 |             ImGui::TreePop();
      |                    ^~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:12667:6: note: 'ImGui::TreePop' declared here
12667 | void ImGui::TreePop()
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13239:20: error: 'TreeNode' is not a member of 'ImGui'; did you mean 'ImGui::TreeNode'?
13239 |         if (ImGui::TreeNode("Popups", "Open Popups Stack (%d)", g.OpenPopupStack.Size))
      |                    ^~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:8237:6: note: 'ImGui::TreeNode' declared here
 8237 | bool ImGui::TreeNode(const char* label)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13244:24: error: 'BulletText' is not a member of 'ImGui'; did you mean 'ImGui::BulletText'?
13244 |                 ImGui::BulletText("PopupID: %08x, Window: '%s'%s%s", g.OpenPopupStack[i].PopupId, window ? window->Name : "NULL", window && (window->Flags & ImGuiWindowFlags_ChildWindow) ? " ChildWindow" : "", window && (window->Flags & ImGuiWindowFlags_ChildMenu) ? " ChildMenu" : "");
      |                        ^~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:8360:6: note: 'ImGui::BulletText' declared here
 8360 | void ImGui::BulletText(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13244:114: error: invalid use of incomplete type 'struct ImGuiWindow'
13244 |                 ImGui::BulletText("PopupID: %08x, Window: '%s'%s%s", g.OpenPopupStack[i].PopupId, window ? window->Name : "NULL", window && (window->Flags & ImGuiWindowFlags_ChildWindow) ? " ChildWindow" : "", window && (window->Flags & ImGuiWindowFlags_ChildMenu) ? " ChildMenu" : "");
      |                                                                                                                  ^~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13244:148: error: invalid use of incomplete type 'struct ImGuiWindow'
13244 |                 ImGui::BulletText("PopupID: %08x, Window: '%s'%s%s", g.OpenPopupStack[i].PopupId, window ? window->Name : "NULL", window && (window->Flags & ImGuiWindowFlags_ChildWindow) ? " ChildWindow" : "", window && (window->Flags & ImGuiWindowFlags_ChildMenu) ? " ChildMenu" : "");
      |                                                                                                                                                    ^~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13244:228: error: invalid use of incomplete type 'struct ImGuiWindow'
13244 |                 ImGui::BulletText("PopupID: %08x, Window: '%s'%s%s", g.OpenPopupStack[i].PopupId, window ? window->Name : "NULL", window && (window->Flags & ImGuiWindowFlags_ChildWindow) ? " ChildWindow" : "", window && (window->Flags & ImGuiWindowFlags_ChildMenu) ? " ChildMenu" : "");
      |                                                                                                                                                                                                                                    ^~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13246:20: error: 'TreePop' is not a member of 'ImGui'; did you mean 'ImGui::TreePop'?
13246 |             ImGui::TreePop();
      |                    ^~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:12667:6: note: 'ImGui::TreePop' declared here
12667 | void ImGui::TreePop()
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13248:20: error: 'TreeNode' is not a member of 'ImGui'; did you mean 'ImGui::TreeNode'?
13248 |         if (ImGui::TreeNode("Internal state"))
      |                    ^~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:8237:6: note: 'ImGui::TreeNode' declared here
 8237 | bool ImGui::TreeNode(const char* label)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13251:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13251 |             ImGui::Text("HoveredWindow: '%s'", g.HoveredWindow ? g.HoveredWindow->Name : "NULL");
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13251:81: error: invalid use of incomplete type 'struct ImGuiWindow'
13251 |             ImGui::Text("HoveredWindow: '%s'", g.HoveredWindow ? g.HoveredWindow->Name : "NULL");
      |                                                                                 ^~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13252:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13252 |             ImGui::Text("HoveredRootWindow: '%s'", g.HoveredRootWindow ? g.HoveredRootWindow->Name : "NULL");
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13252:93: error: invalid use of incomplete type 'struct ImGuiWindow'
13252 |             ImGui::Text("HoveredRootWindow: '%s'", g.HoveredRootWindow ? g.HoveredRootWindow->Name : "NULL");
      |                                                                                             ^~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13253:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13253 |             ImGui::Text("HoveredId: 0x%08X/0x%08X (%.2f sec)", g.HoveredId, g.HoveredIdPreviousFrame, g.HoveredIdTimer); // Data is "in-flight" so depending on when the Metrics window is called we may see current frame information or not
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13254:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13254 |             ImGui::Text("ActiveId: 0x%08X/0x%08X (%.2f sec), ActiveIdSource: %s", g.ActiveId, g.ActiveIdPreviousFrame, g.ActiveIdTimer, input_source_names[g.ActiveIdSource]);
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13255:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13255 |             ImGui::Text("ActiveIdWindow: '%s'", g.ActiveIdWindow ? g.ActiveIdWindow->Name : "NULL");
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13255:84: error: invalid use of incomplete type 'struct ImGuiWindow'
13255 |             ImGui::Text("ActiveIdWindow: '%s'", g.ActiveIdWindow ? g.ActiveIdWindow->Name : "NULL");
      |                                                                                    ^~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13256:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13256 |             ImGui::Text("NavWindow: '%s'", g.NavWindow ? g.NavWindow->Name : "NULL");
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13256:69: error: invalid use of incomplete type 'struct ImGuiWindow'
13256 |             ImGui::Text("NavWindow: '%s'", g.NavWindow ? g.NavWindow->Name : "NULL");
      |                                                                     ^~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13257:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13257 |             ImGui::Text("NavId: 0x%08X, NavLayer: %d", g.NavId, g.NavLayer);
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13258:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13258 |             ImGui::Text("NavActive: %d, NavVisible: %d", g.IO.NavActive, g.IO.NavVisible);
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13259:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13259 |             ImGui::Text("NavActivateId: 0x%08X, NavInputId: 0x%08X", g.NavActivateId, g.NavInputId);
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13260:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13260 |             ImGui::Text("NavDisableHighlight: %d, NavDisableMouseHover: %d", g.NavDisableHighlight, g.NavDisableMouseHover);
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13261:20: error: 'Text' is not a member of 'ImGui'; did you mean 'ImGui::Text'?
13261 |             ImGui::Text("DragDrop: %d, SourceId = 0x%08X, Payload \"%s\" (%d bytes)", g.DragDropActive, g.DragDropPayload.SourceId, g.DragDropPayload.DataType, g.DragDropPayload.DataSize);
      |                    ^~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:7252:6: note: 'ImGui::Text' declared here
 7252 | void ImGui::Text(const char* fmt, ...)
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13262:20: error: 'TreePop' is not a member of 'ImGui'; did you mean 'ImGui::TreePop'?
13262 |             ImGui::TreePop();
      |                    ^~~~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:12667:6: note: 'ImGui::TreePop' declared here
12667 | void ImGui::TreePop()
      |      ^~~~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:13265:12: error: 'End' is not a member of 'ImGui'; did you mean 'ImGui::End'?
13265 |     ImGui::End();
      |            ^~~
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:6186:6: note: 'ImGui::End' declared here
 6186 | void ImGui::End()
      |      ^~~~~
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h: In instantiation of 'void IM_DELETE(T*&) [with T = ImGuiWindow]':
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:3623:18:   required from here
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:175:60: error: invalid use of incomplete type 'struct ImGuiWindow'
  175 | template <typename T> void IM_DELETE(T*& p) { if (p) { p->~T(); ImGui::MemFree(p); p = NULL; } }
      |                                                        ~~~~^
In file included from /dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui.cpp:633:
/dev/hdd/gaussian-splatting/SIBR_viewers/extlibs/imgui/imgui/imgui_internal.h:43:8: note: forward declaration of 'struct ImGuiWindow'
   43 | struct ImGuiWindow;
      |        ^~~~~~~~~~~
gmake[2]: *** [../extlibs/imgui/build/CMakeFiles/imgui.dir/build.make:90: ../extlibs/imgui/build/CMakeFiles/imgui.dir/imgui.cpp.o] Error 1
gmake[1]: *** [CMakeFiles/Makefile2:835: ../extlibs/imgui/build/CMakeFiles/imgui.dir/all] Error 2
[ 15%] Linking CXX shared library libxatlas.so
[ 15%] Built target xatlas
gmake: *** [Makefile:136: all] Error 2
