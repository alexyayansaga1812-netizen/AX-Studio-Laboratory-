@echo off
title AX Studio Laboratory
echo.
echo  Iniciando AX Studio Laboratory...
echo.
cd /d "%~dp0"
start "" cmd /k "npm run dev"
