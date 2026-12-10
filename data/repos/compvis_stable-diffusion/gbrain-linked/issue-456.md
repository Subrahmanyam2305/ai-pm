---
title: Error trying to update extentions
type: issue
tags:
  - issue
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
