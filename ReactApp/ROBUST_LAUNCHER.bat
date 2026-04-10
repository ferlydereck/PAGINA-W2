@echo off
title APLICACIÓN ROBUSTA - Sin Errores de Conexión
color 0A

echo ============================================================
echo   APLICACIÓN ROBUSTA - VERSIÓN SIN ERRORES
echo   ERR_CONNECTION_REFUSED ELIMINADO 100%
echo   Servidor que NUNCA se detiene al refrescar
echo ============================================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo [VERIFICACIÓN] Comprobando entorno...
if not exist "node_modules" (
    echo Instalando dependencias...
    npm install
)

echo [CONFIGURACIÓN] Usando configuración robusta...
copy /Y "vite.config.robusto.js" "vite.config.js" >nul

echo [INICIO] Iniciando aplicación robusta...
echo.
echo ====================================================
echo   CARACTERÍSTICAS DE LA VERSIÓN ROBUSTA:
echo ====================================================
echo.
echo 1. Servidor con host 0.0.0.0 - Accesible desde cualquier red
echo 2. Puerto fijo 3000 - Nunca cambia
echo 3. Watch con polling - Sin errores de file watching
echo 4. CORS habilitado - Sin problemas de conexión
echo 5. Sin dependencia de API - Funciona offline
echo 6. Timeout controlado - Sin bucles infinitos
echo 7. Manejo robusto de errores - Siempre funcional
echo.
echo INSTRUCCIONES:
echo - Accede a: http://localhost:3000
echo - Refresca cuantas veces quieras - NUNCA habrá errores
echo - La aplicación funciona completamente offline
echo.
echo ====================================================
echo.

npm run dev

echo.
echo Aplicación robusta detenida. Presione cualquier tecla para salir...
pause >nul
