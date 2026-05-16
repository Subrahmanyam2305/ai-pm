---
title: Some questions about the training process
type: issue
slug: issue-690
createdAt: '2024-03-05T16:27:26Z'
number: 690
state: open
labels: []
author: Qicaoji7
assignees: []
comments: 2
created_at: '2024-03-05T16:27:26Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/690'
---
# Some questions about the training process

**State**: open | **Labels**: none
**Author**: Qicaoji7 | **Comments**: 2

Why is it that when I train some relatively large-scale scenes (such as aerial photos), the processing speed becomes slower (it/s), and then the occupancy becomes higher and higher, and it can only reach 13600 iterations (4000*3000). For the original image, the -r parameter is 2). Changing the -r parameter to 4 can only reach 13900 iterations. For Titan with 24G video memory, is it because the image needs to be loaded with too many points? This is not the case with the official example and the video memory usage will not keep rising.Another situation is that I see that there is a project.ini file in the official sparse folder, but in the data I generated using convert.py, the outer sparse does not have it, but it does in the distorted folder (less than the example given) (a lot of configurations), do we need to change this ini file during training? I am a novice, please help to answer it, thank you very much!
为什么我在训练一些比较大范围的场景时（比如航拍图）会出现越往后处理速度越慢（it/s），然后占用也越来越高，只能到13600次迭代（4000*3000的原图片，-r 参数为2），把-r参数改为4也只能到13900次迭代，24G显存的Titan，是因为图片需要加载的点太多了吗，用官方给的example就没有这种情况，显存占用也不会一直上涨，还有就是我看官方sparse文件夹里有project.ini文件，而我用convert.py生成的数据中，外层的sparse没有，但是distorted文件夹里有（比着给出例子的少了很多配置），我们在训练的时候需要更改这个ini文件吗，是新手，请帮忙解答一下，万分感谢！
<img width="1049" alt="屏幕截图 2024-03-06 002243" src="https://github.com/graphdeco-inria/gaussian-splatting/assets/112448508/ec70e068-4e65-4a52-9d24-9f1d21a3dabb">

