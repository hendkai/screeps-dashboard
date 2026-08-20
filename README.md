# Screeps Dashboard for GitHub Pages

A modern dashboard for the Screeps game, optimized for hosting on GitHub Pages.

## 🚀 Features

- **Direct API communication**: Works without a server, perfect for GitHub Pages
- **Real-time statistics**: Energy, CPU, creeps, rooms
- **Interactive charts**: Historical charts for important metrics
- **Responsive design**: Works on desktop and mobile
- **Proxy mode**: Optional for local development

## 📦 GitHub Pages Setup

1. **Create a repository**: Create a new GitHub repository
2. **Upload files**: Upload all dashboard files to the repository
3. **Enable GitHub Pages**:
   - Go to Settings → Pages
   - Select "Deploy from a branch"
   - Select the "main" branch and "/ (root)"
4. **Done**: Your dashboard will be available at `https://username.github.io/repository-name`

## 🔧 Configuration

1. **Get an API token**:
   - Go to https://screeps.com/
   - Log in and go to Account → Settings
   - Create a new API token

2. **Configure the dashboard**:
   - Open the dashboard
   - Click "Configuration"
   - Enter your API token
   - Save the settings

## 🌐 CORS Handling

By default, the dashboard uses **direct mode**, which attempts to communicate directly with the Screeps API. If you encounter CORS problems:

### Solution 1: Browser Extension

Install a CORS extension for your browser:
- **Chrome**: "CORS Unblock" or "Disable CORS"
- **Firefox**: "CORS Everywhere"

### Solution 2: Proxy Mode (local only)

For local development, you can use proxy mode:

```bash
# In the dashboard directory
python3 proxy-server.py
```

Then click "Proxy Mode" in the dashboard.

## 📂 Project Structure

```
screeps-dashboard/
├── index.html              # Main HTML file
├── screeps-api.js          # API communication
├── dashboard.js            # Dashboard logic
├── proxy-server.py         # Optional: CORS proxy for local development
├── start-proxy.sh          # Script to start the proxy
└── README.md               # This file
```

## 🔨 Local Development

```bash
# Clone the repository
git clone https://github.com/username/screeps-dashboard.git
cd screeps-dashboard

# Option 1: Open directly
# Open index.html in your browser

# Option 2: Use a local server
python3 -m http.server 8080
# Then open http://localhost:8080

# Option 3: Use the CORS proxy
python3 proxy-server.py
# Then activate proxy mode in the dashboard
```

## 🛠️ Customization

### Custom Styles

Edit the CSS variables in `index.html`:

```css
:root {
    --screeps-green: #00ff88;  /* Primary color */
    --screeps-blue: #4ecdc4;   /* Accent color */
    --dark-bg: #1a1a1a;        /* Background */
    --card-bg: #2a2a2a;        /* Card color */
}
```

### Additional API Endpoints

Extend `screeps-api.js` with additional functions:

```javascript
async getMarketOrders() {
    return await this.request("game/market/orders");
}
```

## 🚨 Troubleshooting

### "CORS Error"

- Install a browser extension to disable CORS
- Use proxy mode for local development
- Check that your API token is correct

### "API Token Not Set"

- Click "Configuration" and enter your token
- Check the token on the Screeps website

### "Proxy Server Unreachable"

- Make sure the proxy is running: `python3 proxy-server.py`
- Switch to direct mode for GitHub Pages

## 📄 License

MIT License - see the GitHub repository for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Create a pull request

## 📧 Support

If you have questions or problems, create an issue in the GitHub repository.
