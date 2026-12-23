@echo off
set EMSDK=E:\Code\emsdk
call E:\Code\emsdk\emsdk_env.bat >nul 2>&1
cd /d P:\ammo-custom-build\20261222-1307\build
"C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\CMake\bin\cmake.exe" -G Ninja -DCMAKE_BUILD_TYPE=Release -DBUILD_EXTRAS=ON -DBUILD_CPU_DEMOS=ON -DBUILD_DEMOS=OFF -DBUILD_MULTITHREADING=OFF -DBUILD_UNIT_TESTS=OFF -DCLOSURE=0 -DCMAKE_POLICY_VERSION_MINIMUM=3.5 "-DPython3_EXECUTABLE=E:/Code/emsdk/python/3.9.2-nuget_64bit/python.exe" "-DPYTHON=E:/Code/emsdk/python/3.9.2-nuget_64bit/python.exe" -DCMAKE_MAKE_PROGRAM="C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\Ninja\ninja.exe" -DCMAKE_TOOLCHAIN_FILE=E:/Code/emsdk/upstream/emscripten/cmake/Modules/Platform/Emscripten.cmake P:/ammo.js-kripken > ..\configure.log 2>&1
exit /b %ERRORLEVEL%

