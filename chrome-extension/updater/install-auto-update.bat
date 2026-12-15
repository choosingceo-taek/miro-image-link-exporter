@echo off
rem RACK collector - turn on automatic updates (run once, double-click).
rem Registers an hourly Windows scheduled task that runs rack-update.ps1 in this folder,
rem then runs it once now.
set "PS1=%~dp0rack-update.ps1"
schtasks /Create /F /SC HOURLY /TN "RACK collector update" /TR "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File \"%PS1%\""
if errorlevel 1 (
  echo.
  echo [FAILED] Could not register the scheduled task. Take a screenshot of this window.
  pause
  exit /b 1
)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%PS1%" -Show
echo.
echo [OK] Automatic update is on. RACK collector checks GitHub every hour.
echo      Result log: %~dp0update-log.txt
echo      To update right away at any time: double-click update-now.bat in this folder.
pause