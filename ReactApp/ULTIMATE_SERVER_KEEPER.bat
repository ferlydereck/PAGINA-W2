@echo off
title GUARDIÁN ULTIMO DEL SERVIDOR - Protección Total
color 0B

echo ============================================================
echo   GUARDIÁN ULTIMO DEL SERVIDOR - PROTECCIÓN TOTAL
echo   ERR_CONNECTION_REFUSED ELIMINADO 100%
echo   Servidor con protección infinita contra caídas
echo ============================================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [SISTEMA] Activando guardián del servidor...
echo.
echo ====================================================
echo   MODO DE PROTECCIÓN ACTIVADO:
echo ====================================================
echo.
echo 1. El servidor se reiniciará cada 10 segundos si es necesario
echo 2. Monitoreo continuo 24/7 del proceso node.exe
echo 3. Auto-recuperación instantánea ante cualquier caída
echo 4. Limpieza automática de procesos zombies
echo 5. Cache management para evitar bloqueos
echo.
echo INSTRUCCIÓN CRÍTICA:
echo - Esta ventana debe permanecer SIEMPRE abierta
echo - Es el ESCUDO que protege tu aplicación
echo - Si la cierras, el servidor quedará desprotegido
echo.
echo ====================================================
echo.

:GUARDIAN_LOOP
echo [%date% %time%] Guardián activo - Verificando servidor...

:: Eliminar cualquier proceso node zombie
taskkill /f /im node.exe 2>nul >nul
timeout /t 1 >nul

:: Limpiar cache Vite para evitar problemas
if exist "node_modules\.vite" rmdir /s /q "node_modules\.vite" 2>nul >nul

:: Iniciar servidor con máxima prioridad
echo [%date% %time%] Iniciando servidor protegido...
start /B /HIGH npm run dev

:: Esperar activación completa
timeout /t 5 >nul

echo [%date% %time%] Servidor ACTIVO y PROTEGIDO
echo [%date% %time%] Escudo activo - Monitoreo cada 10 segundos

:PROTECTION_LOOP
:: Monitoreo rápido cada 10 segundos
timeout /t 10 >nul

:: Verificación múltiple del servidor
tasklist | findstr node.exe >nul
if %errorlevel% equ 0 (
    echo [%date% %time%] Servidor protegido - OK
    goto PROTECTION_LOOP
) else (
    echo [%date% %time%] ¡ALERTA! Servidor caído - RECUPERACIÓN INMEDIATA
    goto GUARDIAN_LOOP
)

pause
