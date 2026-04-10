@echo off
title Servidor Estable - Sistema Gestion Documental
color 0A

echo =============================================
echo   SERVIDOR ESTABLE - CONFIGURACION AVANZADA
echo =============================================
echo.
echo Iniciando servidor con configuracion optimizada...
echo.

cd /d "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"

echo Limpiando procesos anteriores...
taskkill /f /im node.exe 2>nul
timeout /t 2 >nul

echo Limpiando cache de Vite...
if exist "node_modules\.vite" rmdir /s /q "node_modules\.vite" 2>nul
if exist "dist" rmdir /s /q "dist" 2>nul

echo Instalando dependencias actualizadas...
npm install

echo.
echo Iniciando servidor con configuracion estable...
echo.
echo Caracteristicas activadas:
echo - Auto-reinicio en errores
echo - Polling para cambios de archivos  
echo - Puerto flexible (3000/5173)
echo - Apertura automatica del navegador
echo - CORS habilitado
echo.

npm run dev

pause
