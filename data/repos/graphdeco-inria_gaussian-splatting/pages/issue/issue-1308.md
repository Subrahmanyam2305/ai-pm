---
title: COLMAP command dismatch in convert.py
type: issue
slug: issue-1308
createdAt: '2026-01-18T13:17:20Z'
number: 1308
state: open
labels: []
author: JimZhang168872
assignees: []
comments: 2
created_at: '2026-01-18T13:17:20Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1308'
---
# COLMAP command dismatch in convert.py

**State**: open | **Labels**: none
**Author**: JimZhang168872 | **Comments**: 2

Env: Ubuntu 22.04 + CUDA 12.1
 COLMAP 3.14.0.dev0 -- Structure-from-Motion and Multi-View Stereo
(Commit afe04f56 on 2025-11-07 with CUDA)
If I run the original code, program will raise an error telling it doesn't know the parameter 'SiftExtraction.use gpu'. So I make a change in the code below:
```
if not args.skip_matching:
    os.makedirs(args.source_path + "/distorted/sparse", exist_ok=True)

    ## Feature extraction
    feat_extracton_cmd = colmap_command + " feature_extractor "\
        "--database_path " + args.source_path + "/distorted/database.db \
        --image_path " + args.source_path + "/input \
        --ImageReader.single_camera 1 \
        --ImageReader.camera_model " + args.camera + " \
        **--FeatureExtraction.use_gpu " + str(use_gpu)**
    exit_code = os.system(feat_extracton_cmd)
    if exit_code != 0:
        logging.error(f"Feature extraction failed with code {exit_code}. Exiting.")
        exit(exit_code)

    ## Feature matching
    feat_matching_cmd = colmap_command + " exhaustive_matcher \
        --database_path " + args.source_path + "/distorted/database.db \
        **--FeatureMatching.use_gpu " + str(use_gpu)**
    exit_code = os.system(feat_matching_cmd)
```
I changed the code which is bold then the code can progress without errors.
