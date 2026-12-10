---
title: img2img.py arg name is possibly wrong
type: issue
slug: issue-182
createdAt: '2022-09-04T15:08:05Z'
number: 182
state: open
labels: []
author: Rosefalk
assignees: []
comments: 1
created_at: '2022-09-04T15:08:05Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/182'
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
