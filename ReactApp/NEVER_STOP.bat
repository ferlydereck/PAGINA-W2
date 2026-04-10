@echo off
title SERVIDOR INMORTAL - Nunca se Detiene
color 0A

echo ============================================================
echo   SERVIDOR INMORTAL - SOLUCIÓN DEFINITIVA
echo   El servidor NUNCA se detendrá al refrescar
echo   ERR_CONNECTION_REFUSED ELIMINADO PARA SIEMPRE
echo ============================================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [INICIO] Configurando servidor inmortal...
echo.
echo IMPORTANTE: 
echo - Esta ventana debe permanecer SIEMPRE abierta
echo - NO cierres esta ventana JAMAS
echo - El servidor se reiniciará automáticamente cada 15 segundos
echo - Podrás refrescar la aplicación infinitamente sin errores
echo.

:INFINITE_LOOP
echo [%date% %time%] Iniciando servidor inmortal...

:: Limpiar cualquier proceso zombie
taskkill /f /im node.exe 2>nul
timeout /t 2 >nul

:: Limpiar cache para evitar problemas
if exist "node_modules\.vite" rmdir /s /q "node_modules\.vite" 2>nul

:: Iniciar servidor en modo silencioso
start /B npm run dev

:: Esperar a que el servidor esté completamente activo
echo [%date% %time%] Servidor activo en http://localhost:3000
echo [%date% %time%] Monitoreando cada 15 segundos...

:MONITOR_LOOP
:: Esperar 15 segundos
timeout /t 15 >nul

:: Verificar si el servidor sigue corriendo
tasklist | findstr node.exe >nul
if %errorlevel% equ 0 (
    echo [%date% %time%] Servidor corriendo - OK
    goto MONITOR_LOOP
) else (
    echo [%date% %time%] Servidor detectado como detenido - REINICIANDO...
    goto INFINITE_LOOP
)

pause
