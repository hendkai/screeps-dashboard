# 🔓 CORS-Alternativen (ohne Extensions, ohne externen Proxy)

Du möchtest weder Browser-Extensions noch einen externen Proxy verwenden? Hier sind die Alternativen:

---

## ✅ Option 1: Lokaler Proxy (Empfohlen)

Ein kleiner Node.js Server läuft auf **deinem PC** und leitet Requests weiter.

### Vorteile:
- ✅ Keine Browser-Extensions
- ✅ Kein externer Service (alles lokal)
- ✅ Sicher (läuft nur auf deinem PC)
- ✅ Funktioniert in jedem Browser

### Setup:

**1. Node.js installieren** (falls noch nicht vorhanden)
- Download: https://nodejs.org
- Version: 18+ empfohlen

**2. Proxy starten**
```bash
# Im Dashboard-Verzeichnis
node local-proxy.js
```

Du siehst:
```
========================================
🚀 Screeps Local Proxy läuft!
========================================
Port: 3000
URL: http://localhost:3000
```

**3. Dashboard konfigurieren**

Öffne das Dashboard und drücke F12 (Console):
```javascript
window.dashboard.api.setProxyUrl('http://localhost:3000');
location.reload();
```

**Fertig!** Dashboard nutzt jetzt den lokalen Proxy.

### Automatischer Start (Optional)

**Linux/Mac:** `start-local-proxy.sh`
```bash
chmod +x start-local-proxy.sh
./start-local-proxy.sh
```

**Windows:** `start-local-proxy.bat`
```cmd
start-local-proxy.bat
```

### Hinweise:
- Proxy muss laufen während du das Dashboard nutzt
- Strg+C stoppt den Proxy
- Kein Internet = Proxy funktioniert trotzdem (Screeps API braucht aber Internet)

---

## ⚠️  Option 2: Browser ohne CORS (Für Fortgeschrittene)

Starte Chrome/Edge so, dass CORS nicht gecheckt wird.

### Vorteile:
- ✅ Keine zusätzliche Software
- ✅ Kein Proxy nötig

### Nachteile:
- ⚠️  Sicherheitsfunktionen deaktiviert
- ⚠️  Nur für Dashboard verwenden!
- ⚠️  KEINE anderen Websites öffnen in dieser Session

### Setup:

**Linux/Mac:**
```bash
chmod +x start-browser-no-cors.sh
./start-browser-no-cors.sh
```

**Windows:**
```cmd
start-browser-no-cors.bat
```

**Manuell (Chrome/Edge):**
```bash
# Linux/Mac
google-chrome \
  --user-data-dir="/tmp/chrome-no-cors" \
  --disable-web-security \
  --disable-features=IsolateOrigins,site-per-process \
  "https://hendkai.github.io/screeps-dashboard/"

# Windows
"C:\Program Files\Google\Chrome\Application\chrome.exe" ^
  --user-data-dir="%TEMP%\chrome-no-cors" ^
  --disable-web-security ^
  --disable-features=IsolateOrigins,site-per-process ^
  "https://hendkai.github.io/screeps-dashboard/"
```

### ⚠️  WICHTIG:
- **NUR für das Dashboard verwenden!**
- Öffne KEINE anderen Websites (Banking, Social Media, etc.)
- Schließe das Browser-Fenster wenn du fertig bist
- Nutze deinen normalen Browser für andere Websites

---

## 🖥️  Option 3: Als Desktop App (Electron)

Verpacke das Dashboard als Desktop-App (ohne CORS-Probleme).

### Vorteile:
- ✅ Native Desktop App
- ✅ Keine Browser-Probleme
- ✅ Eigenständige Anwendung

### Nachteile:
- ⚠️  Komplexerer Setup
- ⚠️  Größere Download-Größe

### Quick Start:

```bash
npm install -g electron

# Erstelle main.js
cat > main.js << 'EOF'
const { app, BrowserWindow } = require('electron');

app.on('ready', () => {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      webSecurity: false  // Disable CORS
    }
  });

  win.loadURL('https://hendkai.github.io/screeps-dashboard/');
});
EOF

# Starte App
electron main.js
```

---

## 📊 Vergleich der Optionen

| Option | Setup | Sicherheit | Einfachheit | Empfehlung |
|--------|-------|------------|-------------|------------|
| **Lokaler Proxy** | 5 min | ✅ Hoch | ⭐⭐⭐⭐ | **Beste Wahl** |
| **Browser ohne CORS** | 2 min | ⚠️  Mittel | ⭐⭐⭐⭐⭐ | Okay für Quick-Test |
| **Electron App** | 10 min | ✅ Hoch | ⭐⭐⭐ | Für Power-User |
| **CORS Extension** | 1 min | ✅ Hoch | ⭐⭐⭐⭐⭐ | Am einfachsten |
| **Externer Proxy** | 10 min | ✅ Hoch | ⭐⭐⭐⭐ | Am flexibelsten |

---

## 🤔 Welche Option ist richtig für mich?

### Ich möchte es **am einfachsten**:
→ **Browser ohne CORS** (Option 2)
- 2 Minuten Setup
- Aber: Vorsichtig nutzen!

### Ich möchte es **am sichersten**:
→ **Lokaler Proxy** (Option 1)
- Einmal starten, dann nutzen
- Keine Browser-Sicherheit kompromittiert

### Ich nutze es **täglich**:
→ **Electron App** (Option 3)
- Wie eine normale Desktop-App
- Oder: **Externer Proxy** (PROXY_SETUP.md)

### Ich möchte **gar nichts installieren**:
→ **CORS Extension** installieren
- Chrome: [CORS Unblock](https://chrome.google.com/webstore/detail/cors-unblock/lfhmikememgdcahcdlaciloancbhjino)
- Firefox: [CORS Everywhere](https://addons.mozilla.org/en-US/firefox/addon/cors-everywhere/)

---

## 🐛 Troubleshooting

### Lokaler Proxy

**"Port 3000 already in use"**
```bash
# Ändere Port in local-proxy.js:
const PORT = 3001;  // Oder 3002, 3003, etc.

# Dann im Dashboard:
window.dashboard.api.setProxyUrl('http://localhost:3001');
```

**"node: command not found"**
```bash
# Node.js installieren:
# - https://nodejs.org
# Oder via Package Manager:
# Ubuntu/Debian: sudo apt install nodejs
# Mac: brew install node
```

**Proxy läuft aber Dashboard hat immer noch CORS-Fehler**
```javascript
// Prüfe Proxy-URL in Console:
console.log(window.dashboard.api.getProxyUrl());
// Sollte ausgeben: "http://localhost:3000"

// Falls nicht gesetzt:
window.dashboard.api.setProxyUrl('http://localhost:3000');
localStorage.setItem('screeps_proxy_url', 'http://localhost:3000');
location.reload();
```

### Browser ohne CORS

**"Browser schließt sofort"**
- Scripts haben eine Warnung, drücke ENTER zum Fortfahren
- Windows: Rechtsklick → "Als Administrator ausführen"

**"Immer noch CORS-Fehler"**
- Stelle sicher dass du das neue Browser-Fenster nutzt (nicht ein bestehendes)
- Das Script erstellt ein neues Profil, nutze nur dieses Fenster

---

## 💡 Warum gibt es CORS überhaupt?

CORS (Cross-Origin Resource Sharing) ist eine **Sicherheitsfunktion** des Browsers:

```
Browser sagt: "Du bist auf hendkai.github.io,
               darfst aber NICHT zu screeps.com/api!"
```

**Warum?**
- Verhindert dass bösartige Websites deine Cookies/Tokens stehlen
- Schützt vor CSRF-Attacken
- Isoliert verschiedene Websites voneinander

**Warum ist es hier ein Problem?**
- Screeps API sendet keine CORS-Header für Browser-Requests
- Dashboard und API sind auf verschiedenen Domains
- Browser blockiert aus Sicherheitsgründen

**Die Lösungen:**
1. **Proxy** - Umgeht Browser (Server macht Request)
2. **CORS aus** - Deaktiviert Schutz (vorsichtig nutzen!)
3. **Extension** - Erlaubt explizit screeps.com

---

## ✅ Empfehlung

Für die meisten Nutzer:

**Start:** Browser ohne CORS (Option 2)
- Schnell zum Testen
- Vorsichtig nutzen

**Langfristig:** Lokaler Proxy (Option 1)
- Läuft einfach im Hintergrund
- Sicher und zuverlässig

**Täglich:** Electron App (Option 3) oder Externer Proxy
- Fühlt sich an wie eine richtige App
- Keine Proxy-Server nötig

---

## 📚 Weitere Infos

- **Externer Proxy Setup:** Siehe `PROXY_SETUP.md`
- **Screeps API Docs:** https://docs.screeps.com/api/
- **CORS Explained:** https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS

Bei Fragen → GitHub Issues öffnen!
