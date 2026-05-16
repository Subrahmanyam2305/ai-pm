---
title: 'AttributeError: module ''typing'' has no attribute ''TypedDict'''
type: issue
slug: issue-859
createdAt: '2024-06-20T11:01:29Z'
number: 859
state: closed
labels: []
author: wzh506
assignees: []
comments: 2
created_at: '2024-06-20T11:01:29Z'
closed_at: '2024-06-21T01:17:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/859'
---
# AttributeError: module 'typing' has no attribute 'TypedDict'

**State**: closed | **Labels**: none
**Author**: wzh506 | **Comments**: 2

I run the train.py and find no errors,but when I try to run render.py,I find :

```
Traceback (most recent call last):
  File "render.py", line 18, in <module>
    import torchvision
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torchvision/__init__.py", line 5, in <module>
    from torchvision import datasets
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torchvision/datasets/__init__.py", line 1, in <module>
    from ._optical_flow import KittiFlow, Sintel, FlyingChairs, FlyingThings3D, HD1K
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torchvision/datasets/_optical_flow.py", line 13, in <module>
    from .utils import verify_str_arg
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torchvision/datasets/utils.py", line 21, in <module>
    import requests
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/requests/__init__.py", line 164, in <module>
    from .api import delete, get, head, options, patch, post, put, request
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/requests/api.py", line 11, in <module>
    from . import sessions
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/requests/sessions.py", line 15, in <module>
    from .adapters import HTTPAdapter
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/requests/adapters.py", line 60, in <module>
    from urllib3.contrib.socks import SOCKSProxyManager
  File "/data/wangzhaohui/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/urllib3/contrib/socks.py", line 75, in <module>
    class _TYPE_SOCKS_OPTIONS(typing.TypedDict):
AttributeError: module 'typing' has no attribute 'TypedDict'
```
could someone help me?
