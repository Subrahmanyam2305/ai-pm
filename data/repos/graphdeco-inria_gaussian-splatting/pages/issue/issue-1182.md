---
title: 'Training error : gaussian-splatting-Windows'
type: issue
slug: issue-1182
createdAt: '2025-03-06T09:12:46Z'
number: 1182
state: open
labels: []
author: HSIN-0309
assignees: []
comments: 2
created_at: '2025-03-06T09:12:46Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1182'
---
# Training error : gaussian-splatting-Windows

**State**: open | **Labels**: none
**Author**: HSIN-0309 | **Comments**: 2

I used the code from [**`[gaussian-splatting-Windows](https://github.com/jonstephens85/gaussian-splatting-Windows)`**,](https://github.com/jonstephens85/gaussian-splatting-Windows) however, I met the error below.

After successfully running **`python convert.py-s data/....`** on my split dataset, I moved on to the **training** part. However, I encountered an error...

(gaussian_splatting) PS C:\Users\HSIN\NeRF_self\gaussian-splatting> **`python train.py -s data/Takachiho_Miyazaki_mini`**
Optimizing
Traceback (most recent call last):
  File "C:\Users\HSIN\NeRF_self\gaussian-splatting\train.py", line 280, in <module>
    network_gui.init(args.ip, args.port)
  File "C:\Users\HSIN\NeRF_self\gaussian-splatting\gaussian_renderer\network_gui.py", line 30, in init
    listener.bind((host, port))
**`OSError: [WinError 10048] Only one usage of each socket address (protocol/network address/port) is normally permitted`**



Could anyone tell me the reason for this? I wonder if my dataset size is too small...
