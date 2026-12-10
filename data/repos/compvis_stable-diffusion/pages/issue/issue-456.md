---
title: Error trying to update extentions
type: issue
slug: issue-456
createdAt: '2022-11-03T13:27:38Z'
number: 456
state: open
labels: []
author: Veniema
assignees: []
comments: 1
created_at: '2022-11-03T13:27:38Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/456'
---
# Error trying to update extentions

**State**: open | **Labels**: none
**Author**: Veniema | **Comments**: 1

Error checking updates for images-browser:
Traceback (most recent call last):
  File "C:\Users\venie\stable-diffusion-webui\modules\ui_extensions.py", line 59, in check_updates
    ext.check_updates()
  File "C:\Users\venie\stable-diffusion-webui\modules\extensions.py", line 57, in check_updates
    for fetch in repo.remote().fetch("--dry-run"):
  File "C:\Users\venie\stable-diffusion-webui\venv\lib\site-packages\git\remote.py", line 886, in fetch
    res = self._get_fetch_info_from_stderr(proc, progress,
  File "C:\Users\venie\stable-diffusion-webui\venv\lib\site-packages\git\remote.py", line 763, in _get_fetch_info_from_stderr
    with open(fetch_head.abspath, 'rb') as fp:
FileNotFoundError: [Errno 2] No such file or directory: 'C:\\Users\\venie\\stable-diffusion-webui\\extensions\\images-browser\\.git\\FETCH_HEAD'
