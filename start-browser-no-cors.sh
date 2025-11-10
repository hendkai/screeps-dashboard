#!/bin/bash
#
# Startet Chrome/Edge mit deaktiviertem CORS
# NUR für Development! NICHT für normales Browsen verwenden!
#

echo "=========================================="
echo "⚠️  WARNUNG: CORS-Sicherheit deaktiviert!"
echo "=========================================="
echo ""
echo "Dieser Browser-Modus deaktiviert wichtige"
echo "Sicherheitsfunktionen. Nutze ihn NUR für"
echo "das Screeps Dashboard und öffne KEINE"
echo "anderen Websites!"
echo ""
echo "Drücke ENTER zum Fortfahren oder Strg+C zum Abbrechen..."
read

# Temporäres Profil erstellen
TEMP_PROFILE="/tmp/chrome-no-cors-$(date +%s)"
mkdir -p "$TEMP_PROFILE"

# Finde Chrome/Chromium/Edge
if command -v google-chrome &> /dev/null; then
    BROWSER="google-chrome"
elif command -v chromium &> /dev/null; then
    BROWSER="chromium"
elif command -v chromium-browser &> /dev/null; then
    BROWSER="chromium-browser"
elif command -v microsoft-edge &> /dev/null; then
    BROWSER="microsoft-edge"
else
    echo "❌ Kein Chrome/Chromium/Edge gefunden!"
    echo ""
    echo "Installiere Chrome oder verwende Option 1 (Lokaler Proxy)"
    exit 1
fi

echo "✅ Starte $BROWSER ohne CORS..."
echo ""

# Starte Browser
$BROWSER \
    --user-data-dir="$TEMP_PROFILE" \
    --disable-web-security \
    --disable-features=IsolateOrigins,site-per-process \
    --disable-site-isolation-trials \
    "https://hendkai.github.io/screeps-dashboard/" \
    &

echo "Browser gestartet!"
echo ""
echo "Wenn du fertig bist:"
echo "1. Schließe ALLE Browser-Fenster"
echo "2. Temp-Profil wird automatisch gelöscht"
echo ""

# Warte auf Browser-Ende
wait

# Cleanup
rm -rf "$TEMP_PROFILE"
echo "✅ Cleanup abgeschlossen"
