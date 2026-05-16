---
title: Question about top view in SIBR_viewers
type: issue
slug: issue-411
createdAt: '2023-10-30T09:44:39Z'
number: 411
state: closed
labels: []
author: oUp2Uo
assignees: []
comments: 1
created_at: '2023-10-30T09:44:39Z'
closed_at: '2023-10-30T09:56:07Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/411'
---
# Question about top view in SIBR_viewers

**State**: closed | **Labels**: none
**Author**: oUp2Uo | **Comments**: 1

Hello,
Top view in SIBR_viewers has a parameter called 'Draw Input Images'.
But no matter whether I check it or not, nothing changed in top view window.
I have read the file `SceneDebugView.cpp` and found the code which looks like rendering images:
```
		if (_scene && _showImages) {
			glEnable(GL_BLEND);
			glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
			int cam_id = 0;
			for (const auto & camInfos : _cameras) {
				if (camInfos.cam.isActive()) {
					const auto & scene_rts = _scene->renderTargets();
					if (scene_rts->getInputRGBTextureArrayPtr()) {
						renderImage(camera_handler.getCamera(), camInfos.cam, scene_rts->getInputRGBTextureArrayPtr()->handle(), cam_id);
					} else {
						renderImage(camera_handler.getCamera(), camInfos.cam, scene_rts->inputImagesRT(), cam_id);
					}
				}
				++cam_id;
			}
			glDisable(GL_BLEND);
		}
```

I thought parameter 'Draw Input Images' just means to draw image like OpenMVS's viewer when changing camera view point.
But it seems that it did not work.

Could you please tell me what actually does this parameter mean,
and how to use it correctly?

Thank you.
