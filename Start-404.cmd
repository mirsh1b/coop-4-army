@echo off
chcp 65001 >nul
setlocal DisableDelayedExpansion
cd /d "%~dp0"
where.exe node.exe >nul 2>nul
if errorlevel 1 (
  echo Node.js не найден. Если он установлен, закройте это окно и откройте Start-404.cmd снова после входа в Windows.
  pause
  exit /b 1
)
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) < 24 ? 1 : 0)" >nul 2>nul
if errorlevel 1 (
  echo Для этой сборки нужна Node.js версии 24 или новее.
  pause
  exit /b 1
)
if not exist "%~dp0dist\index.html" (
  echo Распакуйте весь архив в папку и откройте Start-404.cmd из неё.
  pause
  exit /b 1
)
if not exist "%~dp0node_modules\ws\package.json" (
  echo В папке не хватает файлов игры. Распакуйте архив целиком.
  pause
  exit /b 1
)
node.exe "%~dp0host.mjs"
if errorlevel 1 (
  pause
  exit /b 1
)
