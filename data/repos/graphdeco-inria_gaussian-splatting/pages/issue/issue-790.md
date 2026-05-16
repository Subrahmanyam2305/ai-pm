---
title: 'error: [WinError 2] 系统找不到指定的文件。'
type: issue
slug: issue-790
createdAt: '2024-05-06T10:04:54Z'
number: 790
state: closed
labels: []
author: xgh127
assignees: []
comments: 3
created_at: '2024-05-06T10:04:54Z'
closed_at: '2024-05-10T08:27:19Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/790'
---
# error: [WinError 2] 系统找不到指定的文件。

**State**: closed | **Labels**: none
**Author**: xgh127 | **Comments**: 3

when I try this，it fails：
C:\AI\gaussian-splatting\submodules\diff-gaussian-rasterization-main>python setup.py install
running install
C:\Users\xgh\AppData\Local\Programs\Python\Python310\lib\site-packages\setuptools\command\install.py:34: SetuptoolsDeprecationWarning: setup.py install is deprecated. Use build and pip and other standards-based tools.
  warnings.warn(
C:\Users\xgh\AppData\Local\Programs\Python\Python310\lib\site-packages\setuptools\command\easy_install.py:144: EasyInstallDeprecationWarning: easy_install command is deprecated. Use build and pip and other standards-based tools.
  warnings.warn(
running bdist_egg
running egg_info
writing diff_gaussian_rasterization.egg-info\PKG-INFO
writing dependency_links to diff_gaussian_rasterization.egg-info\dependency_links.txt
writing top-level names to diff_gaussian_rasterization.egg-info\top_level.txt
reading manifest file 'diff_gaussian_rasterization.egg-info\SOURCES.txt'
adding license file 'LICENSE.md'
writing manifest file 'diff_gaussian_rasterization.egg-info\SOURCES.txt'
installing library code to build\bdist.win-amd64\egg
running install_lib
running build_py
running build_ext
error: [WinError 2] 系统找不到指定的文件。
I wonder how to fix this issue。
