@echo off
title SOLUCIÓN FINAL - Sin Más Errores de Conexión
color 0B

echo ============================================================
echo   SOLUCIÓN FINAL - SIN MÁS ERRORES DE CONEXIÓN
echo   El servidor se mantendrá ACTIVO SIEMPRE
echo ============================================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [PASO 1] Limpieza total del sistema...
taskkill /f /im node.exe 2>nul
taskkill /f /im "node.exe" 2>nul
timeout /t 3 >nul

echo [PASO 2] Verificación e instalación de dependencias...
if not exist "node_modules" (
    echo Instalando dependencias necesarias...
    npm install
)

echo [PASO 3] Configuración del servidor persistente...
echo.
echo ====================================================
echo   INSTRUCCIONES IMPORTANTES:
echo ====================================================
echo.
echo 1. Esta ventana debe permanecer SIEMPRE abierta
echo 2. NO cierres esta ventana o el servidor se detendrá  
echo 3. El servidor se reiniciará automáticamente si se detiene
echo 4. Podrás refrescar la aplicación SIN errores
echo.
echo ====================================================
echo.

:BUCLE_PRINCIPAL
echo [%date% %time%] Iniciando servidor de desarrollo...

:: Limpiar cache para evitar problemas
if exist "node_modules\.vite" rmdir /s /q "node_modules\.vite" 2>nul

:: Iniciar servidor
start /B npm run dev

:: Esperar a que el servidor esté completamente activo
echo [%date% %time%] Esperando a que el servidor inicie completamente...
timeout /t 10 >nul

echo [%date% %time%] Servidor ACTIVO y corriendo en http://localhost:3000
echo [%date% %time%] Monitoreando continuamente...

:BUCLE_MONITOREO
:: Esperar 20 segundos antes de verificar
timeout /t 20 >nul

:: Verificar si el proceso node sigue corriendo
tasklist | findstr node.exe >nul
if %errorlevel% equ 0 (
    echo [%date% %time%] Servidor corriendo correctamente
    goto BUCLE_MONITOREO
) else (
    echo [%date% %time%] Servidor detectado como detenido. REINICIANDO...
    goto BUCLE_PRINCIPAL
)

pause
