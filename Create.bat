@echo off
setlocal EnableExtensions EnableDelayedExpansion
color 0A

echo ==========================================
echo.
echo    SSSS  IIIII  L      OOO   H   H  OOO   N   N
echo   S        I    L     O   O  H   H O   O  NN  N
echo    SSS     I    L     O   O  HHHHH O   O  N N N
echo       S    I    L     O   O  H   H O   O  N  NN
echo   SSSS   IIIII  LLLLL  OOO   H   H  OOO   N   N
echo.
echo ==========================================
echo.

echo What do you want to create?
echo [1] Post
echo [2] Page
echo.

set /p "choice=Enter your choice (1 or 2): "

if "%choice%"=="1" goto CreatePost
if "%choice%"=="2" goto CreatePage

echo.
echo [WARNING] Invalid choice! Exiting...
goto End


:CreatePost

echo.
set /p "title=Your Post Title: "

if "!title!"=="" (
    echo [ERROR] Post Title required!
    goto End
)

set /p "slug=Post Slug: "

if "!slug!"=="" (
    echo [ERROR] Slug is required!
    goto End
)

set /p "category=Post Category (One Only): "

if "!category!"=="" set "category=General"

set "content_type=post"

goto PrepareContent


:CreatePage

echo.
set /p "title=Your Page Title: "

if "!title!"=="" (
    echo [ERROR] Page Title required!
    goto End
)

set /p "slug=Page Slug: "

if "!slug!"=="" (
    echo [ERROR] Slug is required!
    goto End
)

set "content_type=page"

goto PrepareContent


:PrepareContent

echo.
echo [INFO] Preparing content...

rem Get current date, year, and month

for /f "tokens=1-3 delims=|" %%A in ('powershell -NoProfile -Command "$d=Get-Date; Write-Output ($d.ToString('yyyy-MM-ddTHH:mm:sszzz') + '|' + $d.ToString('yyyy') + '|' + $d.ToString('MM'))"') do (
    set "date_today=%%A"
    set "year=%%B"
    set "month=%%C"
)

if not defined date_today (
    echo [ERROR] Failed to get current date!
    goto End
)

rem Format slug: lowercase and replace spaces with hyphens

set "SLUG=!slug!"

for /f "delims=" %%I in ('powershell -NoProfile -Command "$env:SLUG.Trim().ToLowerInvariant() -replace '\s+', '-'"') do (
    set "filename=%%I"
)

if "!filename!"=="" (
    echo [ERROR] Invalid slug!
    goto End
)

rem Format category slug for posts

if "!content_type!"=="post" (
    set "CATEGORY=!category!"

    for /f "delims=" %%I in ('powershell -NoProfile -Command "$env:CATEGORY.Trim().ToLowerInvariant() -replace '\s+', '-'"') do (
        set "category_slug=%%I"
    )

    set "thumbnail_base=/uploads/posts/!category_slug!/!year!/!month!"
) else (
    set "thumbnail_base=/uploads/pages/!year!/!month!"
)

rem Create contents/year/month folder

set "target_dir=contents\!year!\!month!"

if not exist "!target_dir!" mkdir "!target_dir!"

rem Check duplicate filename

set "base_filename=!filename!"
set "filepath=!target_dir!\!filename!.md"
set "counter=1"

:CheckFile

if exist "!filepath!" (
    set "filename=!base_filename!-!counter!"
    set "filepath=!target_dir!\!filename!.md"
    set /a counter+=1
    goto CheckFile
)

rem Generate thumbnail path

set "thumbnail_path=!thumbnail_base!/!filename!/"

rem Create thumbnail directory inside public

set "thumbnail_dir=public!thumbnail_path:/=\!"

if not exist "!thumbnail_dir!" mkdir "!thumbnail_dir!"

rem Create Markdown file

if "!content_type!"=="post" (
    (
        echo ---
        echo title: "!title!"
        echo date: "!date_today!"
        echo description: ""
        echo category: "!category!"
        echo type: post
        echo thumbnail: "!thumbnail_path!"
        echo ---
        echo.
    ) > "!filepath!"
) else (
    (
        echo ---
        echo title: "!title!"
        echo date: "!date_today!"
        echo description: ""
        echo type: page
        echo thumbnail: "!thumbnail_path!"
        echo ---
        echo.
    ) > "!filepath!"
)

if not exist "!filepath!" (
    echo.
    echo [ERROR] Failed to create content!
    goto End
)

echo.
echo ==========================================
echo [SUCCESS] Content successfully created!
echo.
echo Type: !content_type!
echo File: !filepath!
echo Thumbnail: !thumbnail_path!
echo ==========================================

goto End


:End

echo.
pause
endlocal