@echo off
title Debangshu Ghosh Portfolio Production Preview
echo ===================================================
echo   BUILDING PRODUCTION BUNDLE & STARTING PREVIEW
echo ===================================================
call npm.cmd run build
echo Build finished! Launching preview...
start http://localhost:4173
npm.cmd run preview -- --port 4173
pause
