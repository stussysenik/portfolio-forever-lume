@echo off
setlocal EnableDelayedExpansion

echo ============================================
echo   Portfolio Forever — Lume Edition
echo   Installation Script (Windows)
echo ============================================

where deno >nul 2>nul
if %errorlevel% neq 0 (
    echo Deno not found. Installing Deno...
    powershell -Command "irm https://deno.land/install.ps1 | iex"
    set "PATH=%USERPROFILE%\.deno\bin;%PATH%"
)

for /f "tokens=*" %%a in ('deno --version') do (
    echo Deno: %%a
    goto :break1
)
:break1

where lume >nul 2>nul
if %errorlevel% neq 0 (
    echo Installing Lume CLI...
    deno install -A -f -g -n lume https://deno.land/x/lume/cli.ts
)

echo Building site...
lume

echo.
echo ============================================
echo   Build complete!
echo   Output: .\_site
echo   Run 'lume --serve' to start dev server
echo ============================================
