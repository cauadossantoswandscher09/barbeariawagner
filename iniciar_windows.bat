@echo off
cd /d "%~dp0"
echo ======================================
echo          LAC BARBEARIA
 echo ======================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao encontrado. Instale Node.js 22.5 ou superior.
  pause
  exit /b 1
)
node -e "const v=process.versions.node.split('.').map(Number); if(v[0]<22 || (v[0]===22 && v[1]<5)){console.error('Atualize para Node.js 22.5 ou superior.');process.exit(1)}"
if errorlevel 1 pause & exit /b 1
echo Iniciando servidor. Mantenha esta janela aberta.
node server.js
pause
