---
title: 'Unexpected key(s) in state_dict: "model_ema.decay", "model_ema.num_updates".'
type: issue
slug: issue-271
createdAt: '2022-09-13T16:29:44Z'
number: 271
state: open
labels: []
author: Guitaricet
assignees: []
comments: 2
created_at: '2022-09-13T16:29:44Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/271'
---
# Unexpected key(s) in state_dict: "model_ema.decay", "model_ema.num_updates".

**State**: open | **Labels**: none
**Author**: Guitaricet | **Comments**: 2

Hi! Thank you for releasing Stable Diffusion, this is an amazing project!

I was trying to fine-tune stable diffusion on a custom dataset and noticed that `main.py` is unable to continue training from either `stable-diffusion-v-1-4-original/sd-v1-4-full-ema.ckpt` or `checkpoints/stable-diffusion-v-1-4-original/sd-v1-4.ckpt` using `--resume` option because of extra keys in the state dict.

After calling

```bash
python main.py \
    --train \
    --base configs/stable-diffusion/finetune.yaml \
    --resume checkpoints/stable-diffusion-v-1-4-original/sd-v1-4.ckpt
```

I get this error

```
Summoning checkpoint.

Traceback (most recent call last):
  File "main.py", line 719, in <module>
    trainer.fit(model, data)
  File "/home/vlialin/miniconda3/envs/ldm/lib/python3.8/site-packages/pytorch_lightning/trainer/trainer.py", line 553, in fit
    self._run(model)
  File "/home/vlialin/miniconda3/envs/ldm/lib/python3.8/site-packages/pytorch_lightning/trainer/trainer.py", line 869, in _run
    self.checkpoint_connector.restore_model()
  File "/home/vlialin/miniconda3/envs/ldm/lib/python3.8/site-packages/pytorch_lightning/trainer/connectors/checkpoint_connector.py", line 142, in restore_model
    self.trainer.training_type_plugin.load_model_state_dict(self._loaded_checkpoint)
  File "/home/vlialin/miniconda3/envs/ldm/lib/python3.8/site-packages/pytorch_lightning/plugins/training_type/training_type_plugin.py", line 152, in load_model_state_dict
    self.lightning_module.load_state_dict(checkpoint["state_dict"])
  File "/home/vlialin/miniconda3/envs/ldm/lib/python3.8/site-packages/torch/nn/modules/module.py", line 1497, in load_state_dict
    raise RuntimeError('Error(s) in loading state_dict for {}:\n\t{}'.format(
RuntimeError: Error(s) in loading state_dict for LatentDiffusion:
	Unexpected key(s) in state_dict: "model_ema.decay", "model_ema.num_updates".
```

So it looks like PyTorch Lightning uses strict loading of the state dict and this makes the released checkpoints incompatible with the training code.

