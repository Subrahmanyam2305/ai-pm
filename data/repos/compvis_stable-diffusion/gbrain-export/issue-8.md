---
title: GUI / notebook for generating images
type: issue
tags:
  - issue
---
# GUI / notebook for generating images

**State**: open | **Labels**: none
**Author**: cpacker | **Comments**: 3

A graphical interface for generating images (both specifying inputs and visualizing/saving outputs) would make it a lot easier to quickly iterate over prompts and other settings.

For anyone wanting something along these lines *right now*, I made a basic notebook version of [`txt2img.py`](https://github.com/CompVis/stable-diffusion/blob/main/scripts/txt2img.py) that exposes the args and their defaults (and keeps the model loaded indefinitely):
https://colab.research.google.com/github/cpacker/stable-diffusion/blob/interactive-notebook/scripts/stable_diffusion_interactive_colab.ipynb

Basically just change settings on a GUI (e.g., just edit the prompt) and re-run a cell:
![image](https://user-images.githubusercontent.com/5475622/184479874-575800d6-62f4-4044-bc32-e62c332f889e.png)

Given the amount of people interested in using the repo, IMO it would be nice to have "official" notebook versions of the main scripts (both `img2img.py` and `txt2img.py`) that expose all the options in a similar way. Not sure if the notebook I linked is the best/cleanest way to do it though (e.g. in its current construction, if anyone changes the args in `txt2img.py` the notebook will go out-of-sync).
