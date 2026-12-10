---
title: Cannot import name 'open_code' from 'io'
type: issue
slug: issue-649
createdAt: '2023-03-07T18:04:59Z'
number: 649
state: closed
labels: []
author: retrosymmetry
assignees: []
comments: 1
created_at: '2023-03-07T18:04:59Z'
closed_at: '2023-04-06T14:19:29Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/649'
---
# Cannot import name 'open_code' from 'io'

**State**: closed | **Labels**: none
**Author**: retrosymmetry | **Comments**: 1

Hi, every time I try launching the webui-user.bat file, python runs into the following error


"
Fatal Python error: init_sys_streams: can't initialize sys standard streams
Traceback (most recent call last):


line 54, in <module>
ImportError: cannot import name 'open_code' from 'io' (unknown location)
Press any key to continue . . .
"



Im a bit of a novice when it comes to python, but ive ensured stab diffusion is all installed correctly (though have been unable to launch so far), and that pyhton is on the correct ver (3.10 64 bit)- as well as python path and home being correctly set.
