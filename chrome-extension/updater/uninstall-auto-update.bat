@echo off
rem RACK collector - turn off automatic updates.
schtasks /Delete /F /TN "RACK collector update"
echo.
echo Automatic update is off.
pause