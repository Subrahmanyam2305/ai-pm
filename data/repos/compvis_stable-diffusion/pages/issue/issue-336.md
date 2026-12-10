---
title: Can pretrained autoencoder stage be used for any new dataset training?
type: issue
slug: issue-336
createdAt: '2022-09-29T12:46:19Z'
number: 336
state: open
labels: []
author: Revist
assignees: []
comments: 2
created_at: '2022-09-29T12:46:19Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/336'
---
# Can pretrained autoencoder stage be used for any new dataset training?

**State**: open | **Labels**: none
**Author**: Revist | **Comments**: 2

In the latent diffusion paper authors mention that:
"A notable advantage of this approach is that we need to train the universal autoencoding stage only once and can therefore reuse it for multiple DM trainings or to explore possibly completely different tasks."
Does that mean that we do not have to retrain autoencoder stage for image <-> latent space encoding / decoding when we want to train DM on a new dataset i.e. the autoencoder is general enough? This seems pretty strange to me.

I see that here:
https://github.com/huggingface/diffusers/pull/356

vae = AutoencoderKL.from_pretrained( args.pretrained_model_name_or_path, subfolder="vae", use_auth_token=args.use_auth_token )

the vae is just loaded, which would seem that this is the case.
