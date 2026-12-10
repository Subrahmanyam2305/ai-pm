---
title: >-
  PytorchStreamReader failed reading zip archive: failed finding central
  directory
type: issue
slug: issue-93
createdAt: '2022-08-25T18:01:17Z'
number: 93
state: open
labels: []
author: SnowConure
assignees: []
comments: 3
created_at: '2022-08-25T18:01:17Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/93'
---
# PytorchStreamReader failed reading zip archive: failed finding central directory

**State**: open | **Labels**: none
**Author**: SnowConure | **Comments**: 3

after trying to run txt2img.py in the environment, I get this error. any ideas?

`Traceback (most recent call last):
  File "scripts/txt2img.py", line 344, in <module>
    main()
  File "scripts/txt2img.py", line 240, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "scripts/txt2img.py", line 50, in load_model_from_config
    pl_sd = torch.load(ckpt, map_location="cpu")
  File "C:\Users\Simon\anaconda3\envs\ldm\lib\site-packages\torch\serialization.py", line 705, in load
    with _open_zipfile_reader(opened_file) as opened_zipfile:
  File "C:\Users\Simon\anaconda3\envs\ldm\lib\site-packages\torch\serialization.py", line 243, in __init__
    super(_open_zipfile_reader, self).__init__(torch._C.PyTorchFileReader(name_or_buffer))
RuntimeError: PytorchStreamReader failed reading zip archive: failed finding central directory`
