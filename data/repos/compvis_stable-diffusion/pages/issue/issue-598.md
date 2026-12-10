---
title: Attribute Error
type: issue
slug: issue-598
createdAt: '2023-01-28T11:16:31Z'
number: 598
state: closed
labels: []
author: Nekonomicon228
assignees: []
comments: 0
created_at: '2023-01-28T11:16:31Z'
closed_at: '2023-01-28T16:15:34Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/598'
---
# Attribute Error

**State**: closed | **Labels**: none
**Author**: Nekonomicon228 | **Comments**: 0

Everything was working correctly before, but now an error occurs.
Please, help!

Traceback (most recent call last):
  File "/content/gdrive/MyDrive/sd/stable-diffusion-webui/webui.py", line 16, in <module>
    from modules import extra_networks_hypernet, ui_extra_networks_hypernets, ui_extra_networks_textual_inversion
  File "/content/gdrive/MyDrive/sd/stable-diffusion-webui/modules/extra_networks_hypernet.py", line 2, in <module>
    from modules.hypernetworks import hypernetwork
  File "/content/gdrive/MyDrive/sd/stable-diffusion-webui/modules/hypernetworks/hypernetwork.py", line 10, in <module>
    import modules.textual_inversion.dataset
  File "/content/gdrive/MyDrive/sd/stable-diffusion-webui/modules/textual_inversion/dataset.py", line 13, in <module>
    from modules import devices, shared
  File "/content/gdrive/MyDrive/sd/stable-diffusion-webui/modules/shared.py", line 16, in <module>
    from modules import localization, extensions, script_loading, errors, ui_components, shared_items
  File "/content/gdrive/MyDrive/sd/stable-diffusion-webui/modules/extensions.py", line 10, in <module>
    extensions_dir = os.path.join(paths.data_path, "extensions")
AttributeError: module 'modules.paths' has no attribute 'data_path'
