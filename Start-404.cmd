@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Установите Node.js 24 LTS и снова откройте Start-404.cmd.
  pause
  exit /b 1
)
node -e "process.exit(Number(process.versions.node.split('.')[0]) < 24 ? 1 : 0)" >nul 2>nul
if errorlevel 1 (
  echo Для этой сборки нужна Node.js версии 24 или новее.
  pause
  exit /b 1
)
node "%~dp0host.mjs"
if errorlevel 1 pause
