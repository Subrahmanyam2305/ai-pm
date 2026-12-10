---
title: 'Removing invisible watermark from '
type: issue
tags:
  - issue
---
# Removing invisible watermark from 

**State**: open | **Labels**: none
**Author**: davide-coccomini | **Comments**: 1

Hello, for experiments I am trying to remove the invisible watermark from generated images.
To do this I commented out these lines within txt2image.py the calls to the put_watermark function and the creation of the wm encoder:
'''
    print("Creating invisible watermark encoder (see https://github.com/ShieldMnt/invisible-watermark)...")
    wm = "StableDiffusionV1".
    wm_encoder = WatermarkEncoder()
    wm_encoder.set_watermark('bytes', wm.encode('utf-8'))
    '''

Can you confirm that this is sufficient to remove it? Do you add some other types of noise at some point in the code?

