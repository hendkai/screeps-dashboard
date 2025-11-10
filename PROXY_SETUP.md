# 🌐 Screeps API Proxy Setup

Dieses Dashboard kann optional über einen **Backend Proxy** arbeiten, um **CORS-Probleme zu umgehen** - ganz ohne Browser-Extensions!

## 🎯 Warum ein Proxy?

**Problem:** Browser blockieren direkte Requests zu `screeps.com/api` wegen CORS (Cross-Origin Resource Sharing).

**Lösung:** Ein Backend-Proxy auf deiner eigenen Domain leitet die Requests weiter:
```
Browser → Dein Proxy (z.B. hendkai.vercel.app) → Screeps API
```

✅ **Keine CORS-Fehler**
✅ **Keine Browser-Extensions nötig**
✅ **Kostenlos mit Vercel/Netlify**

---

## 🚀 Option 1: Deploy zu Vercel (Empfohlen)

### Schritt 1: Vercel Account erstellen
1. Gehe zu [vercel.com](https://vercel.com)
2. Sign up mit GitHub Account (kostenlos)

### Schritt 2: Projekt deployen
```bash
# Installiere Vercel CLI (einmalig)
npm install -g vercel

# Im Projekt-Verzeichnis
cd screeps-dashboard

# Deploy starten
vercel deploy

# Folge den Prompts:
# - Link to existing project? → No
# - Project name? → screeps-dashboard
# - Directory? → ./
# - Override settings? → No
```

### Schritt 3: Production Deploy
```bash
vercel --prod
```

Du erhältst eine URL wie: `https://screeps-dashboard-xxx.vercel.app`

### Schritt 4: Proxy-URL im Dashboard konfigurieren

**Option A: In der Browser Console**
```javascript
// Öffne Dashboard und drücke F12
window.dashboard.api.setProxyUrl('https://screeps-dashboard-xxx.vercel.app/api/screeps-proxy');
location.reload();
```

**Option B: Im LocalStorage**
```javascript
localStorage.setItem('screeps_proxy_url', 'https://screeps-dashboard-xxx.vercel.app/api/screeps-proxy');
location.reload();
```

**Fertig!** ✅ Das Dashboard nutzt jetzt den Proxy - keine CORS-Fehler mehr!

---

## 🚀 Option 2: Deploy zu Netlify

### Schritt 1: Netlify Account erstellen
1. Gehe zu [netlify.com](https://netlify.com)
2. Sign up mit GitHub Account (kostenlos)

### Schritt 2: Projekt deployen
```bash
# Installiere Netlify CLI (einmalig)
npm install -g netlify-cli

# Im Projekt-Verzeichnis
cd screeps-dashboard

# Deploy starten
netlify deploy

# Folge den Prompts
# Wähle: Create & configure a new site
```

### Schritt 3: Production Deploy
```bash
netlify deploy --prod
```

Du erhältst eine URL wie: `https://screeps-dashboard-xxx.netlify.app`

### Schritt 4: Proxy-URL konfigurieren
```javascript
window.dashboard.api.setProxyUrl('https://screeps-dashboard-xxx.netlify.app/api/screeps-proxy');
location.reload();
```

---

## 🐳 Option 3: Eigener Server mit Docker

Falls du einen eigenen Server hast, kannst du den Proxy dort hosten:

### 1. Erstelle `server.js`:
```javascript
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.all('/api/screeps-proxy', async (req, res) => {
    const { endpoint, shard } = req.query;
    let url = `https://screeps.com/api/${endpoint}`;
    if (shard) url += (endpoint.includes('?') ? '&' : '?') + `shard=${shard}`;

    const response = await fetch(url, {
        method: req.method,
        headers: {
            'X-Token': req.headers['x-token'],
            'Content-Type': 'application/json'
        },
        body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined
    });

    const data = await response.json();
    res.json(data);
});

app.listen(3000, () => console.log('Proxy running on port 3000'));
```

### 2. Deploy mit Docker:
```dockerfile
FROM node:18
WORKDIR /app
COPY server.js package.json ./
RUN npm install express node-fetch cors
CMD ["node", "server.js"]
```

```bash
docker build -t screeps-proxy .
docker run -p 3000:3000 screeps-proxy
```

---

## 🔧 Proxy-URL zurücksetzen

Falls du zurück zur direkten Verbindung (mit CORS-Extension) wechseln möchtest:

```javascript
localStorage.removeItem('screeps_proxy_url');
location.reload();
```

---

## 🐛 Troubleshooting

### Proxy funktioniert nicht

**1. Prüfe Proxy-URL:**
```javascript
console.log(window.dashboard.api.getProxyUrl());
// Sollte ausgeben: "https://deine-app.vercel.app/api/screeps-proxy"
```

**2. Prüfe Logs in Console:**
- `📡 Proxy request: ...` = Proxy wird verwendet ✅
- `🌐 Direct request: ...` = Direkte Verbindung (CORS-Problem) ❌

**3. Test Proxy direkt:**
```bash
curl "https://deine-app.vercel.app/api/screeps-proxy?endpoint=auth/me" \
  -H "X-Token: dein-api-token"
```

### Vercel/Netlify Deployment Fehler

**"Function too large":**
- Passiert nicht mit diesem simplen Proxy
- Falls doch: Reduziere Dependencies

**"Timeout":**
- Erhöhe Timeout in `vercel.json`:
```json
{
  "functions": {
    "api/screeps-proxy.js": {
      "maxDuration": 30
    }
  }
}
```

---

## 💰 Kosten

**Vercel Free Tier:**
- 100 GB Bandwidth/Monat
- 100.000 Function Invocations/Monat
- ✅ Mehr als genug für persönlichen Gebrauch

**Netlify Free Tier:**
- 100 GB Bandwidth/Monat
- 125.000 Function Requests/Monat
- ✅ Ebenfalls ausreichend

---

## 📊 Wie es funktioniert

```
┌─────────────┐
│   Browser   │
│  (dein PC)  │
└──────┬──────┘
       │ 1. Request zu deiner Domain
       │    (keine CORS-Probleme!)
       ↓
┌─────────────────────┐
│   Vercel/Netlify    │
│   Proxy Function    │
│  (dein Backend)     │
└──────┬──────────────┘
       │ 2. Forward zu Screeps API
       │    mit deinem Token
       ↓
┌─────────────────────┐
│   Screeps API       │
│  screeps.com/api    │
└─────────────────────┘
```

**Vorteile:**
✅ Browser macht Request zu deiner Domain → keine CORS-Blockade
✅ Proxy leitet Request zu Screeps weiter → API funktioniert
✅ Antwort kommt zurück über Proxy → Browser erhält Daten

**Sicherheit:**
🔒 API Token wird nur im Request-Header gesendet
🔒 Token wird NICHT im Proxy gespeichert
🔒 Proxy ist nur ein "Durchleiter"

---

## 🎉 Fertig!

Nach dem Setup:
1. ✅ Keine CORS-Fehler mehr
2. ✅ Keine Browser-Extensions nötig
3. ✅ Dashboard funktioniert überall
4. ✅ Kostenlos und zuverlässig

Bei Fragen → GitHub Issues öffnen!
