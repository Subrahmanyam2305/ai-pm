---
title: 'ValueError: max() arg is an empty sequenc'
type: issue
slug: issue-443
createdAt: '2022-10-31T00:04:56Z'
number: 443
state: open
labels: []
author: dengwen168
assignees: []
comments: 0
created_at: '2022-10-31T00:04:56Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/443'
---
# ValueError: max() arg is an empty sequenc

**State**: open | **Labels**: none
**Author**: dengwen168 | **Comments**: 0

I run the script, everything is OK, the images have been created,   but on the last step, I got the following error:

`/content/drive/MyDrive/AI/StableDiffusion/2022-09/20220903000939_%05d.png -> /content/drive/MyDrive/AI/StableDiffu'/content/drive/MyDrive/AI/StableDiffusion/2022-09/sion/2022-09/20220903000939.mp4
---------------------------------------------------------------------------
ValueError                                Traceback (most recent call last)
[<ipython-input-10-454b1046edd9>](https://localhost:8080/#) in <module>
     24             fname = f"{path_name_modifier}_%05d.png"
     25             all_step_dirs = [os.path.join(args.outdir, d) for d in os.listdir(args.outdir) if os.path.isdir(os.path.join(args.outdir,d))]
---> 26             newest_dir = max(all_step_dirs, key=os.path.getmtime)
     27             image_path = os.path.join(newest_dir, fname)
     28             print(f"Reading images from {image_path}")

ValueError: max() arg is an empty sequence`

How to solve this problem?
Thanks.
