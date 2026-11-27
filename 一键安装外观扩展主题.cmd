@echo off
chcp 65001 >nul
title ZCode 一键安装「原生外观扩展（主题 / 插画 / 字体 / 光晕）」
echo ====================================================
echo   正在为 ZCode 安装原生「设置 → 外观」主题与字体扩展...
echo   主题：松石墨青 / 夏林清风 / 晨雾青柠 / 暮云微醺 / 云雾海蓝 / 暖沙宣纸 / 北欧极夜 / 松烟墨玉 / 黑金流光
echo   插画：4 套「雪御前」限定原画 + 10 款手绘意境
echo ====================================================
echo.

rem ── 管理员权限自检（ZCode 装在 Program Files 时需要，装在用户目录则不需要）──
net session >nul 2>&1
if errorlevel 1 (
    echo [提示] 正在请求管理员权限以写入 ZCode 安装目录...
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)

rem ── 定位 Node.js（常见安装位置 + PATH 兜底，换电脑自动适配）──
set "NODE_BIN="
if exist "%~dp0node\node.exe" set "NODE_BIN=%~dp0node\node.exe"
if not defined NODE_BIN if exist "C:\Program Files\nodejs\node.exe" set "NODE_BIN=C:\Program Files\nodejs\node.exe"
if not defined NODE_BIN if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_BIN=%ProgramFiles(x86)%\nodejs\node.exe"
if not defined NODE_BIN if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_BIN=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined NODE_BIN where node >nul 2>&1 && set "NODE_BIN=node"
if not defined NODE_BIN (
    echo [失败] 未找到 Node.js，请先在 https://nodejs.org 安装后重试。
    echo.
    pause
    exit /b 1
)

"%NODE_BIN%" "%~dp0zcode-skin-manager.mjs" apply
if %ERRORLEVEL% equ 0 (
    echo.
    echo [完成] 原生外观扩展已成功安装！
    echo 请退出系统托盘中的 ZCode 后重新打开，进入「设置 → 外观」即可自由切换全部主题、插画、字体与光晕开关。
) else (
    echo.
    echo [失败] 写入未成功，请确认 ZCode 安装目录未被锁定后重试。
)
echo.
pause
