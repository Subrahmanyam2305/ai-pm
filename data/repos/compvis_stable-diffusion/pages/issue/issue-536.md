---
title: 'Multi GPU training error: "TypeError: cannot pickle ''module'' object"'
type: issue
slug: issue-536
createdAt: '2022-12-12T18:00:05Z'
number: 536
state: open
labels: []
author: ruairiseosamh
assignees: []
comments: 0
created_at: '2022-12-12T18:00:05Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/536'
---
# Multi GPU training error: "TypeError: cannot pickle 'module' object"

**State**: open | **Labels**: none
**Author**: ruairiseosamh | **Comments**: 0

Hi, I'm trying to train on multiple GPUs. I can train on a single GPU successfully, but when I try to extend to multiple GPUs, I get this error. Has anyone else got this error and solved it, or anyone got this training on multiple GPUs? Not sure if its a stable diffusion, pl or just python error. The command to run it is "python3 main.py -b /home/rward/stable-diffusion/configs/latent-diffusion/cin-ldm-vq-f8.yaml -t --gpus 2,3," Thanks.

> Traceback (most recent call last):
  File "main.py", line 721, in <module>
    trainer.fit(model, data)
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/site-packages/pytorch_lightning/trainer/trainer.py", line 696, in fit
    self._call_and_handle_interrupt(
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/site-packages/pytorch_lightning/trainer/trainer.py", line 648, in _call_and_handle_interrupt
    return self.strategy.launcher.launch(trainer_fn, *args, trainer=self, **kwargs)
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/site-packages/pytorch_lightning/strategies/launchers/multiprocessing.py", line 107, in launch
    mp.start_processes(
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/site-packages/torch/multiprocessing/spawn.py", line 179, in start_processes
    process.start()
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/multiprocessing/process.py", line 121, in start
    self._popen = self._Popen(self)
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/multiprocessing/context.py", line 284, in _Popen
    return Popen(process_obj)
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/multiprocessing/popen_spawn_posix.py", line 32, in __init__
    super().__init__(process_obj)
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/multiprocessing/popen_fork.py", line 19, in __init__
    self._launch(process_obj)
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/multiprocessing/popen_spawn_posix.py", line 47, in _launch
    reduction.dump(process_obj, fp)
  File "/home/rward/anaconda3/envs/ldm/lib/python3.8/multiprocessing/reduction.py", line 60, in dump
    ForkingPickler(file, protocol).dump(obj)
TypeError: cannot pickle 'module' object


