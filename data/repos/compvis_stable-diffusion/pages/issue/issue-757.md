---
title: 'Solution to Stable Diffusion GPU Temperature Issue: a Windows Batch Script'
type: issue
slug: issue-757
createdAt: '2023-07-02T16:13:13Z'
number: 757
state: closed
labels: []
author: ghost
assignees: []
comments: 0
created_at: '2023-07-02T16:13:13Z'
closed_at: '2023-07-06T08:55:07Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/757'
---
# Solution to Stable Diffusion GPU Temperature Issue: a Windows Batch Script

**State**: closed | **Labels**: none
**Author**: ghost | **Comments**: 0

This is a Windows batch script designed to control the temperature of NVIDIA GPUs. I created it to address issues I encountered while using the Stable Diffusion software. When running on my laptop, the software consumes a significant amount of GPU computing resources. Due to limited cooling capacity, the GPU temperature often exceeds 80-90 degrees, which can trigger temperature protection mechanisms leading to blue screens or system crashes. Initially, I considered manually adding temperature control functionality to the source code of Stable Diffusion. However, being a student without prior experience in software development and Python programming, I had to resort to this approach. The core functionality of this script is to use NVIDIA's nvidia-smi tool to read the current GPU temperature and determine whether to suspend or resume a specified process (in this case, python.exe) based on the temperature. When the temperature exceeds the predefined maximum temperature, the script suspends the process. When the temperature falls below the predefined minimum temperature, the script resumes the process. The script continues to loop, effectively controlling the GPU temperature. Therefore, I also hope that Stable Diffusion can incorporate similar GPU temperature control features.

@echo off

set x=0
set max_temperature=79
set min_temperature=51
set process_name=python.exe

:loop
cls
for /f %%G in ('"nvidia-smi.exe --query-gpu=temperature.gpu --format=csv,noheader"') do (
    set "temperature=%%G"
)

echo %temperature%

if %temperature% gtr %max_temperature% (
    echo Temperature is higher than %max_temperature% degrees.
    set x=2
) else if %temperature% gtr %min_temperature% (
    echo Temperature is between %min_temperature% and %max_temperature% degrees.
    set x=1
) else (
    echo Temperature is lower than %min_temperature% degrees.
    set x=0
)

if %x% equ 2 (
    pssuspend.exe %process_name%
) else if %x% equ 0 (
    pssuspend.exe -r %process_name%
) else if %x% equ 1 (
    timeout /t 1 >nul
    goto loop
)

timeout /t 5 > nul
goto loop

中文：
这是一个用于控制英伟达GPU温度的Windows批处理脚本，我创建它是为了解决使用Stable Diffusion软件时遇到的问题。该软件在我的笔记本电脑上运行时会占用大量的GPU计算资源，由于我的电脑散热能力有限，导致GPU温度经常超过80-90度，可能会触发温度保护机制导致蓝屏或死机。本来我考虑在Stable Diffusion的源代码中手动添加温度控制功能，但由于我是一名学生，没有学习过软件开发和Python编程，所以只能采用这种方法。这个脚本的核心功能是使用英伟达的nvidia-smi工具读取当前的GPU温度值，并根据温度判断是否需要暂停或恢复指定的进程（在这里是python.exe）。当温度高于设定的最高温度时，脚本会暂停进程；当温度低于设定的最低温度时，脚本会恢复进程。脚本会不断循环执行，以控制GPU温度。因此，我也希望Stable Diffusion能够增加类似的控制GPU温度的功能。

日本語：
これはNVIDIA GPUの温度を制御するためのWindowsバッチスクリプトです。私はStable Diffusionソフトウェアを使用する際に遭遇した問題を解決するために作成しました。このソフトウェアは私のノートパソコンで実行すると、大量のGPU計算リソースを占有します。私のパソコンの冷却能力が限られているため、GPUの温度は80-90度を超えることがよくあり、それによって温度保護機構が作動し、ブルースクリーンやシステムクラッシュの原因になる可能性があります。もともと私はStable Diffusionのソースコードに手動で温度制御機能を追加することを考えましたが、私は学生であり、ソフトウェア開発やPythonプログラミングの経験がないため、この方法を選択せざるを得ませんでした。このスクリプトの主な機能は、NVIDIAのnvidia-smiツールを使用して現在のGPUの温度を読み取り、温度に基づいて指定されたプロセス（ここではpython.exe）を一時停止または再開するかどうかを判断することです。温度が事前に設定された最大温度を超える場合、スクリプトはプロセスを一時停止します。温度が事前に設定された最低温度を下回る場合、スクリプトはプロセスを再開します。スクリプトは繰り返し実行され、実質的にGPUの温度を制御します。したがって、私はStable Diffusionにも同様のGPU温度制御機能を追加してもらえると嬉しいです。

