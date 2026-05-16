---
title: >-
  (not issue)  GS-related sharing: 
  Dynamic-Interactive-Stereo-ComplexWorld-Creation-&-BinocularRendering
type: issue
slug: issue-664
createdAt: '2024-02-20T04:19:07Z'
number: 664
state: open
labels: []
author: yuedajiong
assignees: []
comments: 2
created_at: '2024-02-20T04:19:07Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/664'
---
# (not issue)  GS-related sharing:  Dynamic-Interactive-Stereo-ComplexWorld-Creation-&-BinocularRendering

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 2

Dynamic-Interactive-Stereo-ComplexWorld-Creation-&-BinocularRendering:
我目前的场景构造：
> 
    Background：image
    Midground：stereo;  & binocular
               way#1:  GS/official,  face-foward                      ($$$ 2.5D-reconstuction: personal-perferred;   one-shot generation:  no) 
    Foreground：stereo;  & binocular;  & ...
               interactive-not:
                   dynamic-not:                     
                         way#1:  GS/official,  360 degree             ($$$ 2.6D-reconstuction: personal-perferred;   one-shot generation:  no)   
                   dynamic-yes:
                         way#1:  4D dynamic GS, ...
               interactive-yes:
                   dynamic-not:                     
                         way#1:  GS+arxiv:2402.00186(GS as surface),etc.
                         way#2:  GS+SuGaR->Mesh (optimized GS as surface; extracted mesh as surface)
                         way#3:  FlexiCubes++/Mesh,  360*360 degree   ($$$ 3.0D-reconstuction: personal-perferred;   one-shot generation:  no)
                   dynamic-yes:
                         way#1:  DOING:  Mesh4D + ...  
                    
    
