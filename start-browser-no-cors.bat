@echo off
REM Startet Chrome/Edge mit deaktiviertem CORS (Windows)
REM NUR für Development! NICHT für normales Browsen verwenden!

echo ==========================================
echo   WARNUNG: CORS-Sicherheit deaktiviert!
echo ==========================================
echo.
echo Dieser Browser-Modus deaktiviert wichtige
echo Sicherheitsfunktionen. Nutze ihn NUR fuer
echo das Screeps Dashboard und oeffne KEINE
echo anderen Websites!
echo.
pause

REM Temporäres Profil
set TEMP_PROFILE=%TEMP%\chrome-no-cors-%RANDOM%

REM Versuche Chrome zu finden
set CHROME=""
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    set CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"
)
if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
    set CHROME="C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
)
if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    set CHROME="C:\Program Files\Microsoft\Edge\Application\msedge.exe"
)
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    set CHROME="C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
)

if %CHROME%=="" (
    echo Kein Chrome/Edge gefunden!
    echo.
    echo Installiere Chrome oder verwende Option 1 (Lokaler Proxy^)
    pause
    exit /b 1
)

echo Starte Browser ohne CORS...
echo.

%CHROME% ^
    --user-data-dir="%TEMP_PROFILE%" ^
    --disable-web-security ^
    --disable-features=IsolateOrigins,site-per-process ^
    --disable-site-isolation-trials ^
    "https://hendkai.github.io/screeps-dashboard/"

echo.
echo Browser geschlossen.
echo Temp-Profil wird geloescht...
rmdir /s /q "%TEMP_PROFILE%" 2>nul
echo Cleanup abgeschlossen.
pause
