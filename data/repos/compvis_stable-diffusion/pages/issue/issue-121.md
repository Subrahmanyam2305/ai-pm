---
title: Save image generation parameters into textfile along with the generated image
type: issue
slug: issue-121
createdAt: '2022-08-29T17:43:45Z'
number: 121
state: open
labels: []
author: DasWookie
assignees: []
comments: 3
created_at: '2022-08-29T17:43:45Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/121'
---
# Save image generation parameters into textfile along with the generated image

**State**: open | **Labels**: none
**Author**: DasWookie | **Comments**: 3

I'm seeing lots of requests to save the image generation details along with the generated image. For times when the metadata might be stripped from the image on posting, having all of the details saved along side the image would help people with keeping track of what prompts they used, and various parameters that created the images. I took a swing at img2img, so this might help with getting the change put into the source. The code change needed for img2img.py is as follows:

On line 271 insert after:
`x_sample = 255. * rearrange(x_sample.cpu().numpy(), 'c h w -> h w c')`

insert:

```
                                outFileName = opt.prompt
                                outFileName = re.sub(', ' , '-', outFileName)
                                outFileName = re.sub(',' , '-', outFileName)
                                outFileName = re.sub('  ' , ' ', outFileName)
                                outFileName = re.sub(' ' , '_', outFileName)
                                outFileName = re.sub('__' , '_', outFileName)
                                outFileName = outFileName[0:240]
                                outFileName += "-" + f"{base_count:05}.png"

                                with open(sample_path + "/" + outFileName + ".txt", 'w') as outFileParams:
                                    outFileParams.write("Prompt: " + str(opt.prompt) + "\n")
                                    outFileParams.write("Input Image File: " + str(opt.init_img) + "\n")
                                    outFileParams.write("Output Directory: " + str(opt.outdir) + "\n")
                                    outFileParams.write("Number of Sampling Steps: " + str(opt.ddim_steps) + "\n")
                                    outFileParams.write("Deterministic ETA Sampling: " + str(opt.ddim_eta) + "\n")
                                    outFileParams.write("Iterations: " + str(opt.n_iter) + "\n")
                                    outFileParams.write("Channels: " + str(opt.C) + "\n")
                                    outFileParams.write("Factor: " + str(opt.f) + "\n")
                                    outFileParams.write("Number of Samples: " + str(opt.n_samples) + "\n")
                                    outFileParams.write("Number of Rows: " + str(opt.n_rows) + "\n")
                                    outFileParams.write("Scale: " + str(opt.scale) + "\n")
                                    outFileParams.write("Strength: " + str(opt.strength) + "\n")
                                    outFileParams.write("Config: " + str(opt.config) + "\n")
                                    outFileParams.write("Model: " + str(opt.ckpt) + "\n")
                                    outFileParams.write("Seed: " + str(opt.seed) + "\n")
                                    if opt.from_file:
                                       outFileParams.write("Prompt File: " + str(opt.from_file) + "\n")
                                    if opt.precision:
                                       outFileParams.write("Precision Scope: " + str(opt.precision) + "\n")
                                    if opt.plms:
                                       outFileParams.write("PLMS: --plms Enabled\n")
                                    else:
                                       outFileParams.write("PLMS: --plms Disabled\n")
                                    if opt.skip_save:
                                       outFileParams.write("Skip Save: " + "--skip_save Enabled\n")
                                    else:
                                       outFileParams.write("Skip Save: " + "--skip_save Disabled\n")
                                    if opt.skip_grid:
                                       outFileParams.write("Skip Grid: " + "--skip_grid Enabled\n")
                                    else:
                                       outFileParams.write("Skip Grid: " + "--skip_grid Disabled\n")
                                    if opt.fixed_code:
                                       outFileParams.write("Fixed Input: " + "--fixed_code Enabled\n")
                                    else:
                                       outFileParams.write("Fixed Input: " + "--fixed_code Disabled\n")
```


...and change line 319:
`                                    os.path.join(sample_path, outFileName))
`

to now be:
`                                    os.path.join(sample_path, f"{base_count:05}.png"))
`

---------------------------------------------

Would need the same for txt2img as well. Tested and made changes for the code that will do this. 
