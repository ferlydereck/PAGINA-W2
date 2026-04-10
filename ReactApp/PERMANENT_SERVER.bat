@echo off
title Servidor Permanente - Sistema Gestion Documental
color 0A

echo =============================================
echo   SERVIDOR PERMANENTE - AUTO-REINICIO
echo =============================================
echo.
echo Este servidor se reiniciara automaticamente si se detiene
echo Presione Ctrl+C en esta ventana para detener completamente
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

:RESTART_LOOP
echo.
echo [%time%] Iniciando servidor...
echo.

taskkill /f /im node.exe 2>nul
timeout /t 2 >nul

start /B npm run dev

echo.
echo [%time%] Servidor iniciado. Esperando 30 segundos para verificar...
timeout /t 30 >nul

echo.
echo [%time%] Verificando si el servidor sigue corriendo...
tasklist | findstr node.exe >nul

if %errorlevel% equ 0 (
    echo [%time%] Servidor corriendo correctamente.
    echo [%time%] Esperando 60 segundos antes de siguiente verificacion...
    timeout /t 60 >nul
    goto RESTART_LOOP
) else (
    echo [%time%] Servidor se detuvo. Reiniciando...
    goto RESTART_LOOP
)

pause
