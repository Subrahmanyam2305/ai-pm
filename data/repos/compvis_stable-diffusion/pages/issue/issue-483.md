---
title: Creating the environment using the given `envrionment.yaml`
type: issue
slug: issue-483
createdAt: '2022-11-15T07:38:18Z'
number: 483
state: closed
labels: []
author: JiangZehua
assignees: []
comments: 1
created_at: '2022-11-15T07:38:18Z'
closed_at: '2022-11-15T18:31:57Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/483'
---
# Creating the environment using the given `envrionment.yaml`

**State**: closed | **Labels**: none
**Author**: JiangZehua | **Comments**: 1

Hi there, 

When I am creating the environment using the given `envrionment.yaml` on my local machine, the conda will yell at me about:

```
 Traceback (most recent call last):
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/exceptions.py", line 1129, in __call__
        return func(*args, **kwargs)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda_env/cli/main.py", line 80, in do_call
        exit_code = getattr(module, func_name)(args, parser)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/notices/core.py", line 72, in wrapper
        return_value = func(*args, **kwargs)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda_env/cli/main_update.py", line 130, in execute
        result[installer_type] = installer.install(prefix, specs, args, env)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda_env/installers/conda.py", line 59, in install
        unlink_link_transaction.execute()
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/core/link.py", line 280, in execute
        self.verify()
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/common/io.py", line 86, in decorated
        return f(*args, **kwds)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/core/link.py", line 230, in verify
        self.prepare()
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/core/link.py", line 219, in prepare
        grps = self._prepare(self.transaction_context, stp.target_prefix,
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/core/link.py", line 322, in _prepare
        packages_info_to_link = tuple(read_package_info(prec, pcrec)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/core/link.py", line 322, in <genexpr>
        packages_info_to_link = tuple(read_package_info(prec, pcrec)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/gateways/disk/read.py", line 90, in read_package_info
        paths_data = read_paths_json(epd)
      File "/home/zehua/anaconda3/lib/python3.9/site-packages/conda/gateways/disk/read.py", line 160, in read_paths_json
        data = json.load(paths_json)
      File "/home/zehua/anaconda3/lib/python3.9/json/__init__.py", line 293, in load
        return loads(fp.read(),
      File "/home/zehua/anaconda3/lib/python3.9/json/__init__.py", line 346, in loads
        return _default_decoder.decode(s)
      File "/home/zehua/anaconda3/lib/python3.9/json/decoder.py", line 337, in decode
        obj, end = self.raw_decode(s, idx=_w(s, 0).end())
      File "/home/zehua/anaconda3/lib/python3.9/json/decoder.py", line 355, in raw_decode
        raise JSONDecodeError("Expecting value", s, err.value) from None
    json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)
```

My conda version is 22.9.0 and using Ubuntu 22.04.1 LTS.

Thanks!
