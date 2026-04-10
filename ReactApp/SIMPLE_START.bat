@echo off
title Inicio Simple - Sistema Gestion Documental
color 0A

echo =============================================
echo   INICIO SIMPLE - SERVIDOR BASICO
echo =============================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo Limpiando procesos anteriores...
taskkill /f /im node.exe 2>nul

echo Verificando node_modules...
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

echo.
echo Iniciando servidor basico...
echo Servidor corriendo en: http://localhost:3000
echo Presione Ctrl+C para detener
echo.

npm run dev

pause
