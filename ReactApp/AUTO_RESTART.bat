@echo off
title Sistema de Gestion Documental - Auto Reinicio
color 0A

:MENU
cls
echo =============================================
echo   SISTEMA DE GESTION DOCUMENTAL - FUID
echo =============================================
echo.
echo 1. Iniciar Servidor de Desarrollo
echo 2. Reiniciar Servidor
echo 3. Verificar Estado del Servidor
echo 4. Salir
echo.
set /p choice="Seleccione una opcion (1-4): "

if "%choice%"=="1" goto START_SERVER
if "%choice%"=="2" goto RESTART_SERVER
if "%choice%"=="3" goto CHECK_STATUS
if "%choice%"=="4" goto EXIT
goto MENU

:START_SERVER
cls
echo Iniciando servidor de desarrollo...
cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"
echo.
echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
echo.
echo Iniciando servidor...
start "Servidor React" cmd /k "npm run dev"
timeout /t 3 >nul
echo.
echo Servidor iniciado. Abriendo navegador...
start http://localhost:5173
timeout /t 2 >nul
start http://localhost:3000
goto MENU

:RESTART_SERVER
cls
echo Reiniciando servidor...
cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"
echo.
echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
taskkill /f /im "node.exe" 2>nul
echo.
echo Limpiando cache...
npm cache clean --force 2>nul
echo.
echo Iniciando servidor...
start "Servidor React" cmd /k "npm run dev"
timeout /t 3 >nul
echo.
echo Servidor reiniciado. Abriendo navegador...
start http://localhost:5173
timeout /t 2 >nul
start http://localhost:3000
goto MENU

:CHECK_STATUS
cls
echo Verificando estado del servidor...
echo.
echo Procesos Node.js en ejecucion:
tasklist | findstr node.exe
echo.
echo Verificando puertos...
netstat -ano | findstr :3000
netstat -ano | findstr :5173
echo.
pause
goto MENU

:EXIT
cls
echo Cerrando sistema...
taskkill /f /im node.exe 2>nul
exit
