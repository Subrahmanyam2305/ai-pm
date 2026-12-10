---
title: Update the Stable Diffusion Code from the Diffuser Integration section
type: issue
slug: issue-730
createdAt: '2023-05-23T03:08:11Z'
number: 730
state: open
labels: []
author: lpmora
assignees: []
comments: 0
created_at: '2023-05-23T03:08:11Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/730'
---
# Update the Stable Diffusion Code from the Diffuser Integration section

**State**: open | **Labels**: none
**Author**: lpmora | **Comments**: 0

When I attempted to use the stable diffusion code from the diffuser integration on Colab for the first time, I encountered an error. The error message was as follows:

`---------------------------------------------------------------------------
ImportError                               Traceback (most recent call last)
<ipython-input-9-2b8d08882d81> in <cell line: 3>()
      1 # make sure you're logged in with `huggingface-cli login`
      2 from torch import autocast
----> 3 from diffusers import StableDiffusionPipeline
      4 
      5 pipe = StableDiffusionPipeline.from_pretrained(

4 frames
/usr/local/lib/python3.10/dist-packages/diffusers/pipelines/pipeline_utils.py in <module>
     64     from transformers import PreTrainedModel
     65     from transformers.utils import FLAX_WEIGHTS_NAME as TRANSFORMERS_FLAX_WEIGHTS_NAME
---> 66     from transformers.utils import SAFE_WEIGHTS_NAME as TRANSFORMERS_SAFE_WEIGHTS_NAME
     67     from transformers.utils import WEIGHTS_NAME as TRANSFORMERS_WEIGHTS_NAME
     68 

ImportError: cannot import name 'SAFE_WEIGHTS_NAME' from 'transformers.utils' (/usr/local/lib/python3.10/dist-packages/transformers/utils/__init__.py)`

This error was triggered by this line of code:
image = pipe(prompt)["sample"][0]

I managed to resolve the issue by referring to an example on the stable diffusion 2 Hugging Face's model card, where I found a similar code with a slight variation. The updated code looks like this:
image = pipe(prompt).images[0]

In this version, the method to access the image was changed from .["sample"][0] to .images[0].

So, I would recommend updating your code to prevent others from encountering the same issue.
