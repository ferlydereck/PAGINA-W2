@echo off
title Diagnostico del Servidor - Sistema Gestion Documental
color 0E

echo =============================================
echo   DIAGNOSTICO COMPLETO DEL SERVIDOR
echo =============================================
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo 1. Verificando procesos Node.js...
tasklist | findstr node.exe
echo.

echo 2. Verificando puertos en uso...
netstat -ano | findstr :3000
netstat -ano | findstr :5173
echo.

echo 3. Verificando archivos de configuracion...
if exist "package.json" (
    echo [OK] package.json encontrado
) else (
    echo [ERROR] package.json NO encontrado
)

if exist "vite.config.js" (
    echo [OK] vite.config.js encontrado
) else (
    echo [ERROR] vite.config.js NO encontrado
)

if exist "src\App_simple.jsx" (
    echo [OK] App_simple.jsx encontrado
) else (
    echo [ERROR] App_simple.jsx NO encontrado
)
echo.

echo 4. Verificando node_modules...
if exist "node_modules" (
    echo [OK] node_modules encontrado
) else (
    echo [ERROR] node_modules NO encontrado - Ejecutando npm install...
    npm install
)
echo.

echo 5. Verificando dependencias...
npm list --depth=0
echo.

echo 6. Intentando iniciar servidor en modo verbose...
echo.
echo Presione Ctrl+C si el servidor inicia correctamente
echo.
npm run dev -- --debug

pause
