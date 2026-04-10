@echo off
title Lanzamiento Estable - Sistema Gestion Documental
color 0A

echo =============================================
echo   SISTEMA DE GESTION DOCUMENTAL - FUID
echo   Lanzamiento Estable v2.0
echo =============================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [1/4] Limpiando procesos anteriores...
taskkill /f /im node.exe 2>nul
timeout /t 2 >nul

echo [2/4] Verificando dependencias...
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

echo [3/4] Limpiando cache...
if exist "node_modules\.vite" rmdir /s /q "node_modules\.vite" 2>nul

echo [4/4] Iniciando servidor estable...
echo.
echo Servidor iniciando en: http://localhost:3000
echo Presione Ctrl+C para detener el servidor
echo.

npm run dev

echo.
echo Servidor detenido. Presione cualquier tecla para salir...
pause >nul
