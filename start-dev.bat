@echo off
setlocal
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo Starting The Aanchar Hub on http://localhost:3000 ...
call npm.cmd run dev
pause
