---
title: img2img.py arg name is possibly wrong
type: issue
tags:
  - issue
---
# img2img.py arg name is possibly wrong

**State**: open | **Labels**: none
**Author**: Rosefalk | **Comments**: 1

--init-img to --init_img

```
   parser.add_argument(
        "--init-img",
        type=str,
        nargs="?",
        help="path to the input image"
    )
```

should be

```
   parser.add_argument(
        "--init_img",
        type=str,
        nargs="?",
        help="path to the input image"
    )
```

No? Nothing worked until I changed it.
