---
title: BUG of Proper Timestep Alignment in Sampling Methods such as DDIM
type: issue
slug: issue-686
createdAt: '2023-04-05T06:43:23Z'
number: 686
state: open
labels: []
author: kwonminki
assignees: []
comments: 4
created_at: '2023-04-05T06:43:23Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/686'
---
# BUG of Proper Timestep Alignment in Sampling Methods such as DDIM

**State**: open | **Labels**: none
**Author**: kwonminki | **Comments**: 4

## BUG of Proper Timestep Alignment in Sampling Methods such as DDIM

Upon careful observation, I have discovered a significant issue that may appear trivial but is, in fact, anything but trivial. It concerns the determination of timesteps when using sampling methods such as DDIM. The list of timesteps generated during DDIM sampling is as follows:

```
tensor([981, 961, 941, 921, 901, 881, 861, 841, 821, 801, 781, 761, 741, 721, 701, 681, 661, 641, 621, 601, 581, 561, 541, 521, 501, 481, 461, 441, 421, 401, 381, 361, 341, 321, 301, 281, 261, 241, 221, 201, 181, 161, 141, 121, 101, 81, 61, 41, 21, 1], device='cuda:1')
```
At first glance, one may wonder why the list starts with 981 instead of 1000, which was the value of T during model training. Even though the sampling may still produce satisfactory results despite the offset, it is noteworthy that the timestep is not aligned with the designed one. This misalignment can potentially lead to significant issues, as I discovered during my attempt to solve DDIM inversion. Although the existing DDIM inversion method works to some extent, some images may still be severely damaged.

To illustrate this issue, I attempted to invert an image of a cute puppy using the standard DDIM timestep list. 
![15](https://user-images.githubusercontent.com/33779055/229999919-f874c23f-f039-4ef0-a397-391dd7296b1c.jpg)
I cropped it for resolution.

![x0_gen-DDIMinversion-Various-9-inv_-for_original](https://user-images.githubusercontent.com/33779055/230000021-f9b7bb0b-b265-460e-a9ac-089727bb990d.png)
And it is the result of inversion with previous timesteps.  
The result showed that my cute puppy went somewhere and something strange popped out.
However, upon setting the starting point of the timestep to 999, the inversion result was excellent. 
![x0_gen-DDIMinversion-Various-9-inv_-for_custom](https://user-images.githubusercontent.com/33779055/230000525-1b370bcc-02a7-4c50-a08d-eff8c43cb102.png)

Here is the list of timesteps.
```
tensor([999, 979, 958, 938, 918, 897, 877, 856, 836, 816, 795, 775, 755, 734, 714, 693, 673, 653, 632, 612, 592, 571, 551, 531, 510, 490, 469, 449, 429, 408, 388, 368, 347, 327, 307, 286, 266, 245, 225, 205, 184, 164, 144, 123, 103,  82,  62,  42,  21,   1], device='cuda:1')
```
And the code I used.
```
def custom_set_timesteps(self, num_inference_steps: int, device: Union[str, torch.device] = None, inversion_flag: bool = False):
    """
    Sets the discrete timesteps used for the diffusion chain. Supporting function to be run before inference.

    Args:
        num_inference_steps (int):
            the number of diffusion steps used when generating samples with a pre-trained model.
    """

    if num_inference_steps > self.config.num_train_timesteps:
        raise ValueError(
            f"num_inference_steps: {num_inference_steps} cannot be larger than self.config.train_timesteps:"
            f" {self.config.num_train_timesteps} as the unet model trained with this scheduler can only handle"
            f" maximal {self.config.num_train_timesteps} timesteps."
        )

    self.num_inference_steps = num_inference_steps
    step_ratio = self.config.num_train_timesteps // self.num_inference_steps
    # creates integer timesteps
    timesteps = np.linspace(0, 1, num_inference_steps) * (self.config.num_train_timesteps-2) # T=999
    timesteps = timesteps + 1e-6
    timesteps = timesteps.round().astype(np.int64)
    # reverse timesteps except for inverse diffusion
    if not inversion_flag:
        timesteps = np.flip(timesteps).copy()

    self.timesteps = torch.from_numpy(timesteps).to(device)
    self.timesteps += self.config.steps_offset
```


I will not delve into the reasons for the importance of the 999 timestep in inversion as it would require a lengthy explanation. 
However, I will say that if the DDIM timestep does not start at 999, not only the inversion result, but also the text2img sampling performance, will suffer. 

This is because the sampling process starts from a random Gaussian distribution, which can significantly affect the final result.
