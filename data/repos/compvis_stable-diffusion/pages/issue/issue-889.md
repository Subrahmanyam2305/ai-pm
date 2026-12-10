---
title: 'KeyError: ''sample'''
type: issue
slug: issue-889
createdAt: '2025-04-24T11:54:07Z'
number: 889
state: open
labels: []
author: ProgramerSalar
assignees: []
comments: 0
created_at: '2025-04-24T11:54:07Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/889'
---
# KeyError: 'sample'

**State**: open | **Labels**: none
**Author**: ProgramerSalar | **Comments**: 0

if you get this  error

```
File "<stdin>", line 2, in <module>
  File "/usr/local/lib/python3.11/dist-packages/diffusers/utils/outputs.py", line 110, in __getitem__
    return inner_dict[k]
           ~~~~~~~~~~^^^
KeyError: 'sample'
```

then 
you should modify the  image pipe 

##Before 
```python
with autocast("cuda"):
...     image = pipe(prompt)["sample"][0]  
```

##After 
```python
with autocast("cuda"):
...     image = pipe(prompt)[0]  
...     image[0].save("astronaut_rides_horse.png")
```


Note: before image pipe have the sample in the string format but in the after code i will remove

