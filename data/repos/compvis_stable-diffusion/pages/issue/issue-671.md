---
title: Cant install gfpgan
type: issue
slug: issue-671
createdAt: '2023-03-22T17:26:59Z'
number: 671
state: closed
labels: []
author: AkMesitochito
assignees: []
comments: 1
created_at: '2023-03-22T17:26:59Z'
closed_at: '2023-04-06T12:47:27Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/671'
---
# Cant install gfpgan

**State**: closed | **Labels**: none
**Author**: AkMesitochito | **Comments**: 1

RuntimeError: Couldn't install gfpgan.
Command: "D:\elfinal\novelaileak\stable-diffusion-webui\venv\Scripts\python.exe" -m pip install git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379 --prefer-binary
Error code: 1
stdout: Collecting git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379
Cloning https://github.com/TencentARC/GFPGAN.git (to revision 8d2447a2d918f8eba5a4a01463fd48e45126a379) to c:\users\usuario\appdata\local\temp\pip-req-build-ey5do_yn

stderr: ERROR: Error [WinError 2] The system could not fin the file while executing command git version
ERROR: Cannot find command 'git' - do you have 'git' installed and in your PATH?

I have git already in PATH but it doesnt change anything, is there anything else i can do? 
