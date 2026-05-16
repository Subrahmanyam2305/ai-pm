---
title: >-
  convert.py mess up with folders: The system cannot find the path specified:
  '<location>/sparse'
type: issue
tags:
  - issue
---
# convert.py mess up with folders: The system cannot find the path specified: '<location>/sparse'

**State**: closed | **Labels**: none
**Author**: emepetres | **Comments**: 2

After set up folder as <location>/input with images in there (tested with jpg and png files), and running: `python .\convert.py -s <location> --resize`, the script fails with the error stated on the title:

```
Traceback (most recent call last):
  File ".\convert.py", line 63, in <module>
    files = os.listdir(args.source_path + "/sparse")
FileNotFoundError: [WinError 3] The system cannot find the path specified: '<location>/sparse'
```

If I create the folder _'\<location\>/sparse'_ manually, then it creates _images_N_ folders and fails with the following error:

```
Copying and resizing...
Traceback (most recent call last):
  File ".\convert.py", line 81, in <module>
    files = os.listdir(args.source_path + "/images")
FileNotFoundError: [WinError 3] The system cannot find the path specified: '<location>/images'
```

Finally, If again _\<location\>/images_ folder is created, the script doesn't fail but it doesn't do anything as well:
```
Copying and resizing...
Done.
```

Tested on latest main branch, on windows 11.

BTW thank you for the great work, and for sharing the source code, amaizing!
