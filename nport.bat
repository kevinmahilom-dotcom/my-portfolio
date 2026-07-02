@echo off
title Portfolio Website - Persistent Tunnel
color 0A

echo ========================================
echo    Portfolio Website - Auto-Reconnect
echo ========================================
echo.

REM Kill any existing Next.js processes to prevent port conflict
taskkill /f /im node.exe >nul 2>&1
timeout /t 2 /nobreak >nul

REM Start Next.js development server
echo [INFO] Starting Next.js development server...
start /b cmd /c "npx next dev -p 8000"
timeout /t 5 /nobreak >nul

echo.
echo [INFO] Tunnel will auto-restart every 4 hours
echo [INFO] Press Ctrl+C to stop everything
echo.
echo [INFO] Website running on: http://localhost:8000
echo.

set NAME1=KMahilom
set NAME2=KAMahilom
set CURRENT_NAME=%NAME1%

:loop
echo [%time%] Attempting tunnel with: %CURRENT_NAME%

REM Auto-choose option 3 (random name) if prompted
echo 3 | nport 8000 -s %CURRENT_NAME% 2>nul

if %errorlevel% neq 0 (
    echo [%time%] Failed! Switching to other subdomain...
    if "%CURRENT_NAME%"=="%NAME1%" (
        set CURRENT_NAME=%NAME2%
    ) else (
        set CURRENT_NAME=%NAME1%
    )
    timeout /t 2 /nobreak >nul
    goto loop
)

echo [%time%] Tunnel stopped. Switching subdomain...
if "%CURRENT_NAME%"=="%NAME1%" (
    set CURRENT_NAME=%NAME2%
) else (
    set CURRENT_NAME=%NAME1%
)
timeout /t 5 /nobreak >nul
goto loop
