@echo off
title Update Content Index

echo.
echo ========================================
echo       UPDATE CONTENT INDEX
echo ========================================
echo.

cd /d "%~dp0"

echo Memperbarui Content Index...
echo.

call npm run build:index

if errorlevel 1 (
    echo.
    echo ========================================
    echo       GAGAL MEMPERBARUI INDEX
    echo ========================================
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo       INDEX BERHASIL DIPERBARUI
echo ========================================
echo.

pause
