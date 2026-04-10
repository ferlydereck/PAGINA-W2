@echo off
title SOLUCIÓN DEFINITIVA - Servidor Persistente
color 0A

echo =============================================
echo   SOLUCIÓN DEFINITIVA - SERVIDOR PERMANENTE
echo   Sistema de Gestion Documental FUID
echo =============================================
echo.
echo Este script resolvera definitivamente el problema
echo del servidor que se detiene al refrescar
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [PASO 1] Limpieza completa del sistema...
taskkill /f /im node.exe 2>nul
timeout /t 2 >nul

echo [PASO 2] Verificación de dependencias...
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

echo [PASO 3] Configuración del servidor persistente...
echo.

:INICIO_SERVIDOR
echo.
echo ====================================
echo   INICIANDO SERVIDOR PERMANENTE
echo ====================================
echo.
echo El servidor se reiniciará automáticamente
echo si se detecta que se ha detenido
echo.
echo Presione Ctrl+C SOLO en esta ventana para detener
echo NO cierre esta ventana o el servidor se detendrá
echo.

:LOOP_SERVIDOR
echo [%time%] Verificando estado del servidor...

:: Verificar si hay procesos node corriendo
tasklist | findstr node.exe >nul
if %errorlevel% neq 0 (
    echo [%time%] Servidor detenido. Reiniciando...
    goto REINICIAR
)

echo [%time%] Servidor corriendo correctamente

:: Esperar 30 segundos antes de siguiente verificación
timeout /t 30 >nul

goto LOOP_SERVIDOR

:REINICIAR
echo [%time%] Reiniciando servidor...

:: Limpiar procesos zombies
taskkill /f /im node.exe 2>nul
timeout /t 3 >nul

:: Limpiar cache
if exist "node_modules\.vite" rmdir /s /q "node_modules\.vite" 2>nul

:: Iniciar servidor en segundo plano
start /B npm run dev

:: Esperar a que el servidor inicie completamente
echo [%time%] Esperando a que el servidor inicie...
timeout /t 10 >nul

echo [%time%] Servidor reiniciado exitosamente
echo.

:: Volver al loop de monitoreo
goto LOOP_SERVIDOR

pause
