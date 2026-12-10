---
title: about the classifier-free guidance sampling code ?
type: issue
slug: issue-796
createdAt: '2023-09-18T01:53:33Z'
number: 796
state: open
labels: []
author: JaosonMa
assignees: []
comments: 7
created_at: '2023-09-18T01:53:33Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/796'
---
# about the classifier-free guidance sampling code ?

**State**: open | **Labels**: none
**Author**: JaosonMa | **Comments**: 7

in the paper ,  the latex is 
![image](https://github.com/CompVis/stable-diffusion/assets/23551774/478c97eb-3ba5-4e51-a9f8-ca49b37c92c1)
![image](https://github.com/CompVis/stable-diffusion/assets/23551774/db48e7a9-1809-4946-a9fb-f24944f7ac76)

so i think the code 

```
def get_model_output(x, t):
            if unconditional_conditioning is None or unconditional_guidance_scale == 1.:
                e_t = self.model.apply_model(x, t, c)
            else:
                x_in = torch.cat([x] * 2)
                t_in = torch.cat([t] * 2)
                c_in = torch.cat([unconditional_conditioning, c])
                e_t_uncond, e_t = self.model.apply_model(x_in, t_in, c_in).chunk(2)
                e_t = e_t_uncond + unconditional_guidance_scale * (e_t - e_t_uncond)
            if score_corrector is not None:
                assert self.model.parameterization == "eps"
                e_t = score_corrector.modify_score(self.model, e_t, x, t, c, **corrector_kwargs)

            return e_t
```
from plms.py line 179 
`e_t = e_t_uncond + unconditional_guidance_scale * (e_t - e_t_uncond)`

from my point , it should be
`e_t = e_t + unconditional_guidance_scale * (e_t - e_t_uncond)`

can you tell me why? 
@apolinario @asanakoy @pesser @patrickvonplaten @rromb 

