---
title: AssertionError running img2img.py
type: issue
tags:
  - issue
---
# AssertionError running img2img.py

**State**: open | **Labels**: none
**Author**: ahosama | **Comments**: 4

I'm running stable diffusion locally, txt2img works well. But I'm getting the following error when I try to run img2img:
  File "scripts/img2img.py", line 293, in <module>
    main()
  File "scripts/img2img.py", line 232, in main
    assert os.path.isfile(opt.init_img)
AssertionError
