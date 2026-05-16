---
title: >-
  What is the 'dynamic' in 4D reconstruciton? what is the difficulty for
  'dynamic' reconstuction.
type: issue
slug: issue-592
createdAt: '2024-01-03T13:55:09Z'
number: 592
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2024-01-03T13:55:09Z'
closed_at: '2024-02-09T23:12:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/592'
---
# What is the 'dynamic' in 4D reconstruciton? what is the difficulty for 'dynamic' reconstuction.

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

变化的因素：（尽力构建到4D)
    1.  多视角，静态对象，重建。 (原生GS这种)
     //主要找快速的重建的方法
-->变化/挑战大一点
    2.  单视角，静态对象，生成  OR　生成+重建。
      //可以直接生成，也有先2D多视角生成，然后再重建。
      //主要找立体先验，还要一致。
--->变化/挑战再大一点
    3. 多视角，动态对象   （4D的time，并不一定都是dynamic(shape)，也可能只是shape，也可能只texture, 也可能shape+texture）
      //虽然是多个视角，但对象在动，可能导致每极端情况，每个视角一帧，比每个视角有对象两个不同动作更难
      //如果视角+对象动作变化比较大，SfM这种可能都找不到对应的特征点
      //可能运动部分：很模糊，不一致；或者重建的动作错误
      参见： https://github.com/graphdeco-inria/gaussian-splatting/issues/591   运动的小和尚  （玩具的运动幅度不大）
--->变化/挑战更大一点   
    4. 多视角，动态对象；光照剧烈变化    
      参见： https://github.com/graphdeco-inria/gaussian-splatting/issues/591   运动的小和尚  （第二组视频）
--->变化/挑战更大一点   
    5. 周边环境/物体变化
      遮挡关系，导致需要将对象立体补全；对于遮挡的时间/帧，需要插值或者生成补全，才能保证动作连贯。这就100%是个生成问题了。
      还有挤压互作同时形变； 要恢复出没有挤压的时候的形状；和独立的颜色。
      #稍后做到这一步，构造数据再分享。
