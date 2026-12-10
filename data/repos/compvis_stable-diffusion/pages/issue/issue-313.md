---
title: 'ModuleNotFoundError: No module named ''font_roboto'''
type: issue
slug: issue-313
createdAt: '2022-09-22T18:41:36Z'
number: 313
state: closed
labels: []
author: adifferenthero
assignees: []
comments: 2
created_at: '2022-09-22T18:41:36Z'
closed_at: '2022-09-22T20:35:44Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/313'
---
# ModuleNotFoundError: No module named 'font_roboto'

**State**: closed | **Labels**: none
**Author**: adifferenthero | **Comments**: 2

I'm getting the following error when running webui-user.bat in Windows 11

  File "D:\Downloads\stable-diffusion-webui\launch.py", line 142, in <module>
    start_webui()
  File "D:\Downloads\stable-diffusion-webui\launch.py", line 138, in start_webui
    import webui
  File "D:\Downloads\stable-diffusion-webui\webui.py", line 10, in <module>
    import modules.ui
  File "D:\Downloads\stable-diffusion-webui\modules\ui.py", line 26, in <module>
    import modules.realesrgan_model as realesrgan
  File "D:\Downloads\stable-diffusion-webui\modules\realesrgan_model.py", line 9, in <module>
    import modules.images
  File "D:\Downloads\stable-diffusion-webui\modules\images.py", line 11, in <module>
    from fonts.ttf import Roboto
  File "D:\Downloads\stable-diffusion-webui\venv\lib\site-packages\fonts\ttf\__init__.py", line 6, in <module>
    font_files.update(entry_point.load())
  File "D:\Downloads\stable-diffusion-webui\venv\lib\site-packages\pkg_resources\__init__.py", line 2450, in load
    return self.resolve()
  File "D:\Downloads\stable-diffusion-webui\venv\lib\site-packages\pkg_resources\__init__.py", line 2456, in resolve
    module = __import__(self.module_name, fromlist=['__name__'], level=0)
ModuleNotFoundError: No module named 'font_roboto'

I'm still getting the same error after using pip install font-roboto
