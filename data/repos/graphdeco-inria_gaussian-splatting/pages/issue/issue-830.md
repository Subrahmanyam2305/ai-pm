---
title: 'External rendering : is the opacity taken into account during rasterization'
type: issue
slug: issue-830
createdAt: '2024-05-29T12:46:42Z'
number: 830
state: open
labels: []
author: ArielDeVora
assignees: []
comments: 3
created_at: '2024-05-29T12:46:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/830'
---
# External rendering : is the opacity taken into account during rasterization

**State**: open | **Labels**: none
**Author**: ArielDeVora | **Comments**: 3

Thanks a lot for your excellent work ! 
I'm trying to add Meta's Segment Anything Model to the repo, but some anomalies appear during my personally added rendering process which is handled via cv2 (Python OpenCV). When looking at the generated image using the interactive viewer, the image is well represented (gaussians with right colors and opacities), but when loading the image on cpu, converting it to numpy format, converting from float32 to uint8 and finally rendering the view using cv2 and PIL with the following code, some unwanted gaussians are being rendered (specifically the very bright and colorful ones. Here is my added code :

```python
if iteration == 10000 :
      # Convert image to numpy array
      # print(f"dir(image) : {dir(image)}")
      seg_viewpoint_stack = scene.getTrainCameras().copy()
      seg_viewpoint_cam = seg_viewpoint_stack.pop(20)
      seg_render_pkg = render(seg_viewpoint_cam, gaussians, pipe, bg)
      seg_image = seg_render_pkg["render"]
      seg_image = seg_image.detach().cpu().numpy()
      segment_anything(seg_image)

def segment_anything(image): # image is given in float32, which isn't supported by PIL
    print("Reading image...")
    image = np.transpose(image, (1, 2, 0))
    print(f"Value example in image : {image[500,500,:]}")
    image = (image * 255).astype(np.uint8)
    # image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    print("Loading model...")
    sam_checkpoint = "./sam_vit_h_4b8939.pth"
    model_type = "vit_h"
    device = "cuda"
    print("Loading model on device...")
    sam = sam_model_registry[model_type](checkpoint=sam_checkpoint)
    sam.to(device=device)
    predictor = SamPredictor(sam)
    predictor.set_image(image)
    interactive_segmenter = InteractiveSegmenter(image, predictor)
    interactive_segmenter.ask_for_number_of_points()
    interactive_segmenter.retrieve_all()
```

As you can see, some gaussians at the edge of the object (I'm using a white background during training in order to only generate gaussians on the given object), are being plotted with extremely bright colors, which aren't visible when looking at the object using the same view in the interactive viewer. Is it possible that the opacities aren't taken into account during the rendering using the GaussianRasterizer ? I suspect this to be the problem because this only occures at the edge of the object, where the opoacities are smaller than inside the object. Or could it be that some anomalies occure during the conversion from float32 to uint8 ?

I hope I was clear enough, here are the images highlighting the error (first image is the one rendered using cv2, the second is a screenshot from the SIBR_Viewer).

Thanks a lot for your time.

![problematic image](https://github.com/graphdeco-inria/gaussian-splatting/assets/112868917/7587e2bf-2696-4c17-a1e4-d73ddedea085)
![rendered](https://github.com/graphdeco-inria/gaussian-splatting/assets/112868917/190fee4e-547b-4508-9766-8d83f653ae81)

