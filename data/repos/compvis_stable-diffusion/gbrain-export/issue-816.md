---
title: >-
  Some weird problems: requests.exceptions.ProxyError:
  HTTPSConnectionPool(host='huggingface.co', port=443):
type: issue
tags:
  - issue
---
# Some weird problems: requests.exceptions.ProxyError: HTTPSConnectionPool(host='huggingface.co', port=443):

**State**: open | **Labels**: none
**Author**: zhaosheng-thu | **Comments**: 5

When I finish configuring the virtual environment and run the command: `python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms`, I encounter the following error:

Global seed set to 42
Loading model from models/ldm/stable-diffusion-v1/model.ckpt
Global Step: 470000
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
making attention of type 'vanilla' with 512 in_channels
Working with z of shape (1, 4, 32, 32) = 4096 dimensions.
making attention of type 'vanilla' with 512 in_channels
Traceback (most recent call last):
  File "E:\Conda\envs\ldm\lib\site-packages\urllib3\connectionpool.py", ...
  (Several lines
  ...)
requests.exceptions.ProxyError: HTTPSConnectionPool(host='huggingface.co', port=443): Max retries exceeded with url: /openai/clip-vit-large-patch14/resolve/main/vocab.json (Caused by ProxyError('Cannot connect to proxy.', OSError(0, 'Error')))

What could be the issue? Thank u!
