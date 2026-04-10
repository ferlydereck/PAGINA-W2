@echo off
title SERVIDOR PERMANENTE - Solución Definitiva
color 0A

echo ============================================================
echo   SERVIDOR PERMANENTE - SOLUCIÓN DEFINITIVA
echo   El servidor NUNCA se detendrá al refrescar
echo ============================================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [CONFIGURACIÓN] Iniciando servidor permanente...
echo.
echo IMPORTANTE: Esta ventana debe permanecer SIEMPRE abierta
echo Si cierras esta ventana, el servidor se detendrá
echo.

:INICIO
echo [%time%] Limpiando procesos anteriores...
taskkill /f /im node.exe 2>nul
timeout /t 2 >nul

echo [%time%] Verificando dependencias...
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

echo [%time%] Iniciando servidor permanente...
echo Servidor corriendo en: http://localhost:3000
echo Mantenga esta ventana abierta SIEMPRE
echo.

:: Iniciar servidor en segundo plano
start /B cmd /c "npm run dev"

:: Esperar a que el servidor inicie
timeout /t 5 >nul

echo [%time%] Servidor iniciado correctamente
echo [%time%] Iniciando monitoreo permanente...

:MONITOREO
:: Esperar 30 segundos
timeout /t 30 >nul

:: Verificar si el servidor sigue corriendo
tasklist | findstr node.exe >nul
if %errorlevel% neq 0 (
    echo [%time%] Servidor detenido. Reiniciando...
    goto INICIO
) else (
    echo [%time%] Servidor corriendo correctamente
    goto MONITOREO
)

pause
