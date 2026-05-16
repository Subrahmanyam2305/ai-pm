---
title: Error while trying to create a conda environment using environment.yml
type: issue
slug: issue-585
createdAt: '2024-01-01T02:45:11Z'
number: 585
state: closed
labels: []
author: Snehan2k2
assignees: []
comments: 2
created_at: '2024-01-01T02:45:11Z'
closed_at: '2024-02-09T23:17:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/585'
---
# Error while trying to create a conda environment using environment.yml

**State**: closed | **Labels**: none
**Author**: Snehan2k2 | **Comments**: 2

Preparing transaction: done      
                                                                                                                                                                                  
Verifying transaction: done
                                                                                                                                                                                        
Executing transaction: | "By downloading and using the CUDA Toolkit conda packages, you accept the terms and conditions of the CUDA End User License Agreement (EULA): https://docs.nvidia.com/cuda/eula/index.html"                                                                                                                                                                                                                                                                                                                                                                                                                                     done
                                                                                                                                                                                                               Installing pip dependencies: - Ran pip subprocess with arguments:                                                                                                                                                  

['C:\\Users\\SnehanJ\\.conda\\envs\\gaussian_splatting\\python.exe', '-m', 'pip', 'install', '-U', '-r', 'c:\\Users\\SnehanJ\\gaussian-splatting\\condaenv.zb_jc910.requirements.txt', '--exists-action=b']        

Pip subprocess output:
                                                                                                                                                                                             Processing c:\users\snehanj\gaussian-splatting\submodules\diff-gaussian-rasterization                                                                                                                                

Preparing metadata (setup.py): started                                                                                                                                                                             

Preparing metadata (setup.py): finished with status 'done'                                                                                                                                                       

Processing c:\users\snehanj\gaussian-splatting\submodules\simple-knn                                                                                                                                                 

Preparing metadata (setup.py): started                                                                                                                                                                             

Preparing metadata (setup.py): finished with status 'done'                                                                                                                                                       

Building wheels for collected packages: diff-gaussian-rasterization, simple-knn                                                                                                                                      

Building wheel for diff-gaussian-rasterization (setup.py): started                                                                                                                                                 

Building wheel for diff-gaussian-rasterization (setup.py): finished with status 'error'                                                                                                                            

Running setup.py clean for diff-gaussian-rasterization                                                                                                                                                             

Building wheel for simple-knn (setup.py): started                                                                                                                                                                  

Building wheel for simple-knn (setup.py): finished with status 'error'                                                                                                                                             

Running setup.py clean for simple-knn                                                                                                                                                                            

Failed to build diff-gaussian-rasterization simple-knn                                                                                                                                                             

Installing collected packages: simple-knn, diff-gaussian-rasterization                                                                                                                                               

Running setup.py install for simple-knn: started                                                                                                                                                                   

Running setup.py install for simple-knn: finished with status 'error'                                                                                                                                                                                                                                                                                                                                                               

Pip subprocess error:                                                                                                                                                                                                

error: subprocess-exited-with-error                                                                                                                                                                                                                                                                                                                                                                                                   

× python setup.py bdist_wheel did not run successfully.                                                                                                                                                            

│ exit code: 1                                                                                                                                                                                                     

╰─> [21 lines of output]                                                                                                                                                                                               

running bdist_wheel                                                                                                                                                                                                

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:411: UserWarning: 

Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils 

backend.                                                                                                                                                                                   

warnings.warn(msg.format('we could not find ninja.'))                                                                                                                                                            

running build                                                                                                                                                                                                      

running build_py                                                                                                                                                                                                   

creating build                                                                                                                                                                                                     

creating build\lib.win-amd64-cpython-37                                                                                                                                                                            

creating build\lib.win-amd64-cpython-37\diff_gaussian_rasterization                                                                                                                                                

copying diff_gaussian_rasterization\__init__.py -> build\lib.win-amd64-cpython-37\diff_gaussian_rasterization                                                                                                      

running build_ext                                                                                                                                                                                                  

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:346: UserWarning: Error 

checking compiler version for cl: [WinError 2] The system cannot find the file specified                                                                                                                                                                                                                         

warnings.warn(f'Error checking compiler version for {compiler}: {error}')                                                                                                                                        

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:813: UserWarning: The 

detected CUDA version (11.8) has a minor version mismatch with the version that was used to compile PyTorch (11.6). Most 

likely this shouldn't be a problem.                                                                                                                                                       

warnings.warn(CUDA_MISMATCH_WARN.format(cuda_str_version, torch.version.cuda))                                                                                                                                   

building 'diff_gaussian_rasterization._C' extension                                                                                                                                                                

creating build\temp.win-amd64-cpython-37                                                                                                                                                                           

creating build\temp.win-amd64-cpython-37\Release                                                                                                                                                                   

creating build\temp.win-amd64-cpython-37\Release\cuda_rasterizer                                                                                                                                                   

"C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\bin\nvcc" -c cuda_rasterizer/backward.cu -o build\temp.win-

amd64-cpython-37\Release\cuda_rasterizer/backward.obj -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include\torch\csrc\api\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include\TH -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-

IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -

IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\Include -

Xcudafe --diag_suppress=dll_interface_conflict_dllexport_assumed -Xcudafe --

diag_suppress=dll_interface_conflict_none_assumed -Xcudafe --diag_suppress=field_without_dll_interface -Xcudafe --

diag_suppress=base_class_has_different_dll_interface -Xcompiler /EHsc -Xcompiler /wd4190 -Xcompiler /wd4018 -Xcompiler 

/wd4275 -Xcompiler /wd4267 -Xcompiler /wd4244 -Xcompiler /wd4251 -Xcompiler /wd4819 -Xcompiler /MD -

D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -

D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr -IC:\Users\SnehanJ\gaussian-splatting\submodules\diff-

gaussian-rasterization\third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -

D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_75,code=compute_75 -gencode=arch=compute_75,code=sm_75 -

-use-local-env                                                                                                                                                nvcc fatal   : Cannot 

find compiler 'cl.exe' in PATH                                                                                                                                                               

error: command 'C:\\Program Files\\NVIDIA GPU Computing Toolkit\\CUDA\\v11.8\\bin\\nvcc.exe' failed with exit code 1                                                                                               

[end of output]                                                                                                                                                                                                                                                                                                                                                                                                                   

note: This error originates from a subprocess, and is likely not a problem with pip.                                                                                                                               

ERROR: Failed building wheel for diff-gaussian-rasterization                                                                                                                                                       

error: subprocess-exited-with-error                                                                                                                                                                                                                                                                                                                                                                                                   

× python setup.py bdist_wheel did not run successfully.                                                                                                                                                            

│ exit code: 1                                                                                                                                                                                                     

╰─> [15 lines of output]                                                                                                                                                                                               

running bdist_wheel                                                                                                                                                                                                

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:411: UserWarning: 

Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils 

backend.                                                                                                                                                                                   

warnings.warn(msg.format('we could not find ninja.'))                                                                                                                                                            

running build                                                                                                                                                                                                      

running build_ext                                                                                                                                                                                                  

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:346: UserWarning: Error 

checking compiler version for cl: [WinError 2] The system cannot find the file specified                                                                                                                                                                                                                         

warnings.warn(f'Error checking compiler version for {compiler}: {error}')                                                                                                                                        

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:813: UserWarning: The 

detected CUDA version (11.8) has a minor version mismatch with the version that was used to compile PyTorch (11.6). Most 

likely this shouldn't be a problem.                                                                                                                                                       

warnings.warn(CUDA_MISMATCH_WARN.format(cuda_str_version, torch.version.cuda))                                                                                                                                   

building 'simple_knn._C' extension                                                                                                                                                                                 

creating build                                                                                                                                                                                                     

creating build\temp.win-amd64-cpython-37                                                                                                                                                                           

creating build\temp.win-amd64-cpython-37\Release                                                                                                                                                                   

cl.exe /c /nologo /O2 /W3 /GL /DNDEBUG /MD -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include\torch\csrc\api\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include\TH -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-

IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -

IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\Include /EHsc 

/Tpext.cpp /Fobuild\temp.win-amd64-cpython-37\Release\ext.obj /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 

/wd4018 /wd4190 /EHsc /wd4624 -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -

D_GLIBCXX_USE_CXX11_ABI=0                                error: command 'cl.exe' failed: None                                                                                                                                                                               

[end of output]                                                                                                                                                                                                                                                                                                                                                                                                                   

note: This error originates from a subprocess, and is likely not a problem with pip.                                                                                                                               

ERROR: Failed building wheel for simple-knn                                                                                                                                                                        

error: subprocess-exited-with-error                                                                                                                                                                                                                                                                                                                                                                                                   

× Running setup.py install for simple-knn did not run successfully.                                                                                                                                                

│ exit code: 1                                                                                                                                                                                                     

╰─> [28 lines of output]                                                                                                                                                                                               

running install                                                                                                                                                                                                    

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py:66: 

SetuptoolsDeprecationWarning: setup.py install is deprecated.                                                   !!                                                                                                                                                                                                                                                                                                                                                                                                                                            

********************************************************************************                                                                                                                                   

Please avoid running ``setup.py`` directly.                                                                                                                                                                        

Instead, use pypa/build, pypa/installer or other                                                                                                                                                                   

standards-based tools.                                                                                                                                                                                                                                                                                                                                                                                                                

See https://blog.ganssle.io/articles/2021/10/setup-py-deprecated.html for details.                                                                                                                                 

********************************************************************************                                                                                                                                                                                                                                                                                                                                              

!!                                                                                                                                                                                                                   

self.initialize_options()                                                                                                                                                                                        

running build                                                                                                                                                                                                      

running build_ext                                                                                                                                                                                                  

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:411: UserWarning: 

Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils 

backend.                                                                                                                                                                                   

warnings.warn(msg.format('we could not find ninja.'))                                                                                                                                                            

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:346: UserWarning: Error 

checking compiler version for cl: [WinError 2] The system cannot find the file specified                                                                                                                                                                                                                         

warnings.warn(f'Error checking compiler version for {compiler}: {error}')                                                                                                                                        

C:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:813: UserWarning: The 

detected CUDA version (11.8) has a minor version mismatch with the version that was used to compile PyTorch (11.6). Most 

likely this shouldn't be a problem.                                                                                                                                                       

warnings.warn(CUDA_MISMATCH_WARN.format(cuda_str_version, torch.version.cuda))                                                                                                                                   

building 'simple_knn._C' extension                                                                                                                                                                                 

creating build                                                                                                                                                                                                     

creating build\temp.win-amd64-cpython-37                                                                                                                                                                           

creating build\temp.win-amd64-cpython-37\Release                                                                                                                                                                   

cl.exe /c /nologo /O2 /W3 /GL /DNDEBUG /MD -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include\torch\csrc\api\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-

packages\torch\include\TH -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\lib\site-packages\torch\include\THC "-

IC:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8\include" -

IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\include -IC:\Users\SnehanJ\.conda\envs\gaussian_splatting\Include /EHsc 

/Tpext.cpp /Fobuild\temp.win-amd64-cpython-37\Release\ext.obj /MD /wd4819 /wd4251 /wd4244 /wd4267 /wd4275 

/wd4018 /wd4190 /EHsc /wd4624 -DTORCH_API_INCLUDE_EXTENSION_H -DTORCH_EXTENSION_NAME=_C -

D_GLIBCXX_USE_CXX11_ABI=0                                error: command 'cl.exe' failed: None                                                                                                                                                                               

[end of output]                                                                                                                                                                                                                                                                                                                                                                                                                   

note: This error originates from a subprocess, and is likely not a problem with pip.                                                                                                                             

error: legacy-install-failure                                                                                                                                                                                                                                                                                                                                                                                                         

× Encountered error while trying to install package.                                                                                                                                                               

╰─> simple-knn                                                                                                                                                                                                                                                                                                                                                                                                                        

note: This is an issue with the package mentioned above, not pip.                                                                                                                                                  

hint: See above for output from the failure.                                                                                                                                                                                                                                                                                                                                                                                          

failed                                                                                                                                                                                                                                                                                                                                                                                                                                

CondaEnvException: Pip failed 




Will be really helpful if someone can help me debug this.
