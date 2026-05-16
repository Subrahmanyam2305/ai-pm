---
title: some little bugs?
type: issue
slug: issue-344
createdAt: '2023-10-19T13:29:47Z'
number: 344
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 1
created_at: '2023-10-19T13:29:47Z'
closed_at: '2023-10-21T14:45:54Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/344'
---
# some little bugs?

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 1

#1  （maybe)
        shs = np.random.random((num_pts, 3)) / 255.0    #HERE: if / 255.0, the final shs is around 0.5 without you expected +/-0.28?  direct =0.5?
        pcd = BasicPointCloud(points=xyz, colors=SH2RGB(shs), normals=np.zeros((num_pts, 3)))

        def SH2RGB(sh):
            return sh * C0 + 0.5

        C0 = 0.28209479177387814

#2   (sure)
        features = torch.zeros((fused_color.shape[0], 3, (self.max_sh_degree + 1) ** 2)).float().cuda()
        features[:, :3, 0 ] = fused_color
        features[:, 3:, 1:] = 0.0     #HERE: no dimension #3,  you guys have inited with zeros, need not this line.

#3 
       ......

