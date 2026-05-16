---
title: 'RuntimeError: CUDA error: an illegal memory access was encountered'
type: issue
slug: issue-1077
createdAt: '2024-11-20T02:33:32Z'
number: 1077
state: open
labels: []
author: tdzdog
assignees: []
comments: 8
created_at: '2024-11-20T02:33:32Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1077'
---
# RuntimeError: CUDA error: an illegal memory access was encountered

**State**: open | **Labels**: none
**Author**: tdzdog | **Comments**: 8

Recently, I met a strange error. The gaussian splatting fails during runing as follows:

> Optimizing
> Output folder: ./output/e0d441e3-b [20/11 10:29:01]
> Tensorboard not available: not logging progress [20/11 10:29:01]
> Found transforms_train.json file, assuming Blender data set! [20/11 10:29:01]
> Reading Training Transforms [20/11 10:29:01]
> Reading Test Transforms [20/11 10:29:05]
> Loading Training Cameras [20/11 10:29:13]
> Loading Test Cameras [20/11 10:29:21]
> Number of points at initialisation :  100000 [20/11 10:29:21]
> Training progress:   0%|                                                                              | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
>   File "train.py", line 282, in <module>
>     training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
>   File "train.py", line 111, in training
>     render_pkg = render(viewpoint_cam, gaussians, pipe, bg, use_trained_exp=dataset.train_test_exp, separate_sh=SPARSE_ADAM_AVAILABLE)
>   File "/home/fengxy1/vscode-projects/research/3DGS/gaussian-splatting/gaussian_renderer/__init__.py", line 119, in render
>     rendered_image = rendered_image.clamp(0, 1)
> RuntimeError: CUDA error: an illegal memory access was encountered
> Training progress:   0%|                                                                              | 0/30000 [00:01<?, ?it/s]

The GPU is RTX 3090 with cuda=11.3. The conda environment dependence is:

> Package                     Version
> --------------------------- ---------
> Brotli                      1.0.9
> certifi                     2024.8.30
> charset-normalizer          3.3.2
> diff_gaussian_rasterization 0.0.0
> fused_ssim                  0.0.0
> idna                        3.7
> joblib                      1.4.2
> mkl-fft                     1.3.1
> mkl-random                  1.2.2
> mkl-service                 2.4.0
> numpy                       1.24.3
> opencv-python               4.10.0.84
> pillow                      10.4.0
> pip                         24.2
> plyfile                     0.8.1
> PySocks                     1.7.1
> requests                    2.32.3
> setuptools                  75.1.0
> simple_knn                  0.0.0
> six                         1.16.0
> torch                       1.12.1
> torchaudio                  0.12.1
> torchvision                 0.13.1
> tqdm                        4.67.0
> typing_extensions           4.11.0
> urllib3                     2.2.3
> wheel                       0.44.0

I have tried to establish an entirely new environment but the error still exists. Can anyone help?
