---
title: Size of output image --w --h arguments
type: issue
tags:
  - issue
---
# Size of output image --w --h arguments

**State**: open | **Labels**: none
**Author**: m17358m | **Comments**: 4

Hi! Everything is working perfectly, I love it, thanks a lot! :) when using img2img, I want an output bigger than the input image. Is that possible? I added
     parser.add_argument(
        "--H",
        type=int,
        default=None,
        help="image height, in pixel space",
    )
    
    parser.add_argument(
        "--W",
        type=int,
        default=None,
        help="image width, in pixel space",
    )

but with no effect on the output (still same as input, 512x512). Is there some way to achieve this? thanks in advance!
