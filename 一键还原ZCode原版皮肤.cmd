@echo off
chcp 65001 >nul
title ZCode 一键还原原版默认皮肤
echo ====================================================
echo   正在将 ZCode 还原为官方原版默认皮肤...
echo ====================================================
echo.

rem ── 管理员权限自检（ZCode 装在 Program Files 时需要）──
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

"%NODE_BIN%" "%~dp0zcode-skin-manager.mjs" restore
if %ERRORLEVEL% equ 0 (
    echo.
    echo [完成] 已无损还原为 ZCode 原版默认皮肤！
    echo 请在 ZCode 窗口按 Ctrl+R 刷新（或重启 ZCode）即可生效。
) else (
    echo.
    echo [失败] 请先退出 ZCode 客户端后再双击运行本脚本。
)
echo.
pause
