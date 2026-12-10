---
title: Fatal crash when not able to determine hash
type: issue
slug: issue-664
createdAt: '2023-03-16T09:35:33Z'
number: 664
state: closed
labels: []
author: SleepyYui
assignees: []
comments: 0
created_at: '2023-03-16T09:35:33Z'
closed_at: '2023-03-16T09:37:45Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/664'
---
# Fatal crash when not able to determine hash

**State**: closed | **Labels**: none
**Author**: SleepyYui | **Comments**: 0

When I start the WebUI, I face an issue of the whole terminal crashing and/or any SSH sessions crashing. I got the following console output after SSHing to my laptop running arch. 

```bash
Python 3.10.10 (main, Mar  5 2023, 22:26:53) [GCC 12.2.1 20230201]
Commit hash: <none>
Traceback (most recent call last):
  File "/home/yui/stable-diffusion-webui/launch.py", line 324, in <module>
    prepare_environment()
  File "/home/yui/stable-diffusion-webui/launch.py", line 264, in prepare_environment
    git_clone(stable_diffusion_repo, repo_dir('stable-diffusion-stability-ai'), "Stable Diffusion", stable_diffusion_commit_hash)
  File "/home/yui/stable-diffusion-webui/launch.py", line 120, in git_clone
    current_hash = run(f'"{git}" -C "{dir}" rev-parse HEAD', None, f"Couldn't determine {name}'s hash: {commithash}").strip()
  File "/home/yui/stable-diffusion-webui/launch.py", line 74, in run
    raise RuntimeError(message)
RuntimeError: Couldn't determine Stable Diffusion's hash: 47b6b607fdd31875c9279cd2f4f16b92e4ea958e.
Command: "git" -C "repositories/stable-diffusion-stability-ai" rev-parse HEAD
Error code: 128
stdout: <empty>
stderr: fatal: detected dubious ownership in repository at '/home/yui/stable-diffusion-webui/repositories/stable-diffusion-stability-ai'
To add an exception for this directory, call:

  git config --global --add safe.directory /home/yui/stable-diffusion-webui/repositories/stable-diffusion-stability-ai


Traceback (most recent call last):
  File "/home/yui/stable-diffusion-webui/venv/bin/accelerate", line 8, in <module>
    sys.exit(main())
  File "/home/yui/stable-diffusion-webui/venv/lib/python3.10/site-packages/accelerate/commands/accelerate_cli.py", line 43, in main
    args.func(args)
  File "/home/yui/stable-diffusion-webui/venv/lib/python3.10/site-packages/accelerate/commands/launch.py", line 837, in launch_command
    simple_launcher(args)
  File "/home/yui/stable-diffusion-webui/venv/lib/python3.10/site-packages/accelerate/commands/launch.py", line 354, in simple_launcher
    raise subprocess.CalledProcessError(returncode=process.returncode, cmd=cmd)
subprocess.CalledProcessError: Command '['/home/yui/stable-diffusion-webui/venv/bin/python3', 'launch.py']' returned non-zero exit status 1.
Connection to 10.17.1.47 closed.
```

When I run it directly via the terminal, the terminal abruptly closes. It also is the same output when I dump the logs into a file.

I also added the exception in git, so that doesn't seem to be the problem.
