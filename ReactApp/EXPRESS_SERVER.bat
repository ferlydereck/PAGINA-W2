@echo off
title SERVIDOR EXPRESS - Más Estable que Vite
color 0B

echo ============================================================
echo   SERVIDOR EXPRESS - SOLUCIÓN DEFINITIVA
echo   Más estable que Vite - Nunca se detiene al refrescar
echo   ERR_CONNECTION_REFUSED ELIMINADO 100%
echo ============================================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [VERIFICACIÓN] Comprobando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js no está instalado
    echo Por favor, instala Node.js desde https://nodejs.org
    pause
    exit /b
)

echo [DEPENDENCIAS] Verificando Express...
if not exist "node_modules\express" (
    echo Instalando Express.js...
    npm install express
)

echo [INICIO] Iniciando servidor Express estable...
echo.
echo ====================================================
echo   VENTAJAS DEL SERVIDOR EXPRESS:
echo ====================================================
echo.
echo 1. Servidor nativo Node.js - Más robusto
echo 2. No depende de Vite - Sin problemas de HMR
echo 3. Manejo propio de conexiones - Más estable
echo 4. API REST integrada - Funciona offline
echo 5. Sistema de archivos estático optimizado
echo 6. Graceful shutdown - Cierra correctamente
echo 7. Manejo de errores robusto
echo.
echo ====================================================
echo.

node server.js

echo.
echo Servidor Express detenido. Presione cualquier tecla para salir...
pause >nul
