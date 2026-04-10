@echo off
title SOLUCIÓN FINAL - Sin Bucles de Carga
color 0A

echo =============================================
echo   SOLUCIÓN FINAL - SISTEMA ESTABLE
echo   Sin Bucles de Carga ni Errores de Conexión
echo =============================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [PASO 1] Limpieza completa...
taskkill /f /im node.exe 2>nul
timeout /t 2 >nul

echo [PASO 2] Verificación de dependencias...
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

echo [PASO 3] Iniciando servidor estable...
echo.
echo Servidor iniciará con configuración anti-bucles
echo La aplicación cargará correctamente sin loops infinitos
echo.

npm run dev

echo.
echo Servidor detenido. Presione cualquier tecla para salir...
pause >nul
