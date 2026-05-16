---
title: Very bad training results
type: issue
slug: issue-1013
createdAt: '2024-10-14T12:32:45Z'
number: 1013
state: open
labels: []
author: yuyunlong2002
assignees: []
comments: 15
created_at: '2024-10-14T12:32:45Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1013'
---
# Very bad training results

**State**: open | **Labels**: none
**Author**: yuyunlong2002 | **Comments**: 15

I produced **very poor results** when running Gaussian_stlatting, **not only on my own dataset, but also on the MipNeRF360 scenes**  `tandt_db` provided by the training project.
 There is a significant gap between my training results and the results in the[ pre-trained model](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/datasets/pretrained/models.zip) provided by the project, I don't know where the problem lies, I haven't changed any hyperparameters at all. The hyperparameter settings are the same as on the website：
```self.iterations = 30_000
        self.position_lr_init = 0.00016
        self.position_lr_final = 0.0000016
        self.position_lr_delay_mult = 0.01
        self.position_lr_max_steps = 30_000
        self.feature_lr = 0.0025
        self.opacity_lr = 0.05
        self.scaling_lr = 0.005
        self.rotation_lr = 0.001
        self.percent_dense = 0.01
        self.lambda_dssim = 0.2
        self.densification_interval = 100
        self.opacity_reset_interval = 3000
        self.densify_from_iter = 500
        self.densify_until_iter = 15_000
        self.densify_grad_threshold = 0.0002
        self.random_background = False
        super().__init__(parser, "Optimization Parameters")
```
I don't know if my hardware didn't meet the requirements, but I feel like the result shouldn't be so bad, my hardware is as follows:
```
GPU: Nvidia RTX2070super 8GB
RAM: 16 GB
```

My reconstruction results are compared with the pre trained results as follows：
My Result:
![1](https://github.com/user-attachments/assets/e21472a0-0d42-4c33-a6ae-eeec1cf6f2cf)
Pre-trained:
![2](https://github.com/user-attachments/assets/1b603ff4-2493-44e5-a27d-9bf08702c1db)

The observation results showed that there was **a significant difference in the initial state of the splats**, and as the splashes increased, **many large white spots appeared in the results*.
And I also found that there is **a significant difference in memory size** between point.cly in my iteration30000 and point.cly in pre trained iteration30000：
![1](https://github.com/user-attachments/assets/eb452b0c-486d-44a5-af18-1341aecf39cf)

Not only is there an issue in this particular scenario, but **all demo scenarios and my own datasets (train、trucks、playroom……）currently have the same problem**, Can someone tell me where the problem lies?

