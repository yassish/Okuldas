@echo off
cd /d "%~dp0"
if not exist ".env" (
  echo [UYARI] .env bulunamadi. Once .env.example dosyasini .env olarak kopyalayip GEMINI_API_KEY degerini girin.
  echo.
)
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://localhost:8787'"
node server.js
if errorlevel 1 pause
