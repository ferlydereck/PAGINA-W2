@echo off
title Inicio Rapido - Sistema Gestion Documental
color 0B

echo =============================================
echo   INICIO RAPIDO - SISTEMA GESTION DOCUMENTAL
echo =============================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul

echo Iniciando servidor de desarrollo...
npm run dev

pause
