@echo off
rem RACK collector - update now (double-click this file, or the "RACK update" shortcut on the desktop).
rem Downloads the newest extension files from GitHub main into this extension folder.
rem Chrome switches to the new version by itself within about a minute when it is not collecting
rem (opening the RACK popup switches it at once).
setlocal
set "PS1=%~dp0rack-update.ps1"
echo RACK collector - update now
echo.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%PS1%" -Show
set "RC=%ERRORLEVEL%"

rem Desktop shortcut "RACK update" -> this file, so next time it is one double-click from the desktop.
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$d=[Environment]::GetFolderPath('Desktop'); $s=(New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $d 'RACK update.lnk')); $s.TargetPath='%~f0'; $s.WorkingDirectory='%~dp0'; $s.Save()" >nul 2>&1

echo.
if not "%RC%"=="0" goto failed
echo [OK] Done. Chrome switches to the new version within about a minute - or open the RACK popup now.
echo      A "RACK update" shortcut is on the desktop for next time.
echo      If it is collecting right now, it switches after the run ends.
pause
exit /b 0

:failed
echo [FAILED] Take a screenshot of this window and send it.
echo          Log: %~dp0update-log.txt
pause
exit /b 1
