---
title: Couldn't install gfpgan when installing Webui
type: issue
slug: issue-660
createdAt: '2023-03-14T05:16:37Z'
number: 660
state: closed
labels: []
author: AkMesitochito
assignees: []
comments: 1
created_at: '2023-03-14T05:16:37Z'
closed_at: '2023-04-06T12:58:51Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/660'
---
# Couldn't install gfpgan when installing Webui

**State**: closed | **Labels**: none
**Author**: AkMesitochito | **Comments**: 1

RuntimeError: Couldn't install gfpgan.
Command: "D:\elfinal\novelaileak\stable-diffusion-webui\venv\Scripts\python.exe" -m pip install git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379 --prefer-binary
Error code: 1
stdout: Collecting git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379
  Cloning https://github.com/TencentARC/GFPGAN.git (to revision 8d2447a2d918f8eba5a4a01463fd48e45126a379) to c:\users\usuario\appdata\local\temp\pip-req-build-ey5do_yn

stderr:   ERROR: Error [WinError 2] The system could not fin the file while executing command git version
ERROR: Cannot find command 'git' - do you have 'git' installed and in your PATH?

I have python 3.10.6 and i tried with 3.10.10 but it was the same mistake, what i should do? 
