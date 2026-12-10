---
title: '"LayerNormKernelImpl" not implemented for ''Half'''
type: issue
tags:
  - issue
---
# "LayerNormKernelImpl" not implemented for 'Half'

**State**: open | **Labels**: none
**Author**: 2424004764 | **Comments**: 8

my code:

`    import torch
    from torch import autocast
    from diffusers import StableDiffusionPipeline, LMSDiscreteScheduler

    model_id = "CompVis/stable-diffusion-v1-4"
    # model_id = "KoboldAI/GPT-J-6B-Adventure"
    device = 'cuda' if torch.cuda.is_available() else 'cpu'
    print("running on {}".format(device))

    use_auth_token = "hf_REDACTED"
    scheduler = LMSDiscreteScheduler(beta_start=0.00085, beta_end=0.012, beta_schedule="scaled_linear",
                                     num_train_timesteps=1000)
    pipe = StableDiffusionPipeline.from_pretrained(model_id, scheduler=scheduler, torch_dtype=torch.float16,
                                                   revision="fp16",
                                                   use_auth_token=use_auth_token)
    pipe = pipe.to(device)

    prompt = "a photo of an astronaut riding a horse on mars"
    with autocast("cpu"):
        # image = pipe(prompt).images[0]
        image = pipe(prompt, guidance_scale=7.5)

    image.save("astronaut_rides_horse.png")`


run error：
"LayerNormKernelImpl" not implemented for 'Half'
