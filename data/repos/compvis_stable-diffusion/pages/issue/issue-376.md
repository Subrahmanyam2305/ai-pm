---
title: Stable Diffusion with Gradio UI only uses 50% of the available VRAM
type: issue
slug: issue-376
createdAt: '2022-10-11T20:00:04Z'
number: 376
state: open
labels: []
author: Ghanditti
assignees: []
comments: 0
created_at: '2022-10-11T20:00:04Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/376'
---
# Stable Diffusion with Gradio UI only uses 50% of the available VRAM

**State**: open | **Labels**: none
**Author**: Ghanditti | **Comments**: 0

While using default stable diffusion settings (512x512 image, 50 steps, plms sampler), Stable Diffusion is only utilizing 50% of the available VRAM on my card, a GTX 1070.
This is OpenHardwareMonitor before generating a new image...
![immagine](https://user-images.githubusercontent.com/40966450/195186178-49691590-c18d-4261-aace-b804f93fd935.png)
...and these are the stats while the image is generating. While temps rose by 20°C, VRAM stayed basically the same. 
![immagine](https://user-images.githubusercontent.com/40966450/195186192-0e2db824-a223-4379-abd9-42d4862b141d.png)
I did a couple of generations, and it takes approx. 2 minutes and 10 seconds to generate an image, versus the 38ish it should take with 8GB of VRAM. 

I'm also attaching this screenshot from task manager, showing the GPU stats.
![immagine](https://user-images.githubusercontent.com/40966450/195186496-5f333946-d207-4917-b76c-ce93a8abb627.png)

