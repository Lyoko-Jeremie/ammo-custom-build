@echo off
call E:\Code\emsdk\emsdk_env.bat >nul 2>&1
cd /d P:\ammo-custom-build\20261222-1307\build
"C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions\Microsoft\CMake\Ninja\ninja.exe" > ..\build.log 2>&1
exit /b %ERRORLEVEL%

