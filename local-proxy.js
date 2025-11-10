#!/usr/bin/env node
/**
 * Lokaler Screeps API Proxy
 *
 * Läuft auf deinem PC und leitet Requests weiter.
 * Keine externen Services nötig!
 *
 * Start: node local-proxy.js
 * Dashboard nutzt dann: http://localhost:3000
 */

const http = require('http');
const https = require('https');
const url = require('url');

const PORT = 3000;
const SCREEPS_API = 'https://screeps.com/api/';

// CORS Headers
const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Token, X-Username, X-Password',
    'Access-Control-Max-Age': '86400',
};

const server = http.createServer((req, res) => {
    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(200, CORS_HEADERS);
        res.end();
        return;
    }

    // Parse query parameters
    const parsedUrl = url.parse(req.url, true);
    const { endpoint, shard } = parsedUrl.query;

    if (!endpoint) {
        res.writeHead(400, { ...CORS_HEADERS, 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing endpoint parameter' }));
        return;
    }

    // Build Screeps URL
    let screepsUrl = SCREEPS_API + endpoint;
    if (shard) {
        screepsUrl += (endpoint.includes('?') ? '&' : '?') + `shard=${shard}`;
    }

    // Extract auth headers
    const token = req.headers['x-token'];
    const username = req.headers['x-username'];
    const password = req.headers['x-password'];

    if (!token && (!username || !password)) {
        res.writeHead(401, { ...CORS_HEADERS, 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing authentication' }));
        return;
    }

    // Forward request to Screeps
    const options = {
        method: req.method,
        headers: {
            'Content-Type': 'application/json',
        }
    };

    if (token) {
        options.headers['X-Token'] = token;
    } else {
        options.headers['X-Username'] = username;
        options.headers['X-Password'] = password;
    }

    console.log(`[${new Date().toISOString()}] ${req.method} ${endpoint}${shard ? ` (shard: ${shard})` : ''}`);

    const proxyReq = https.request(screepsUrl, options, (proxyRes) => {
        let data = '';

        proxyRes.on('data', (chunk) => {
            data += chunk;
        });

        proxyRes.on('end', () => {
            res.writeHead(proxyRes.statusCode, {
                ...CORS_HEADERS,
                'Content-Type': 'application/json'
            });
            res.end(data);
        });
    });

    proxyReq.on('error', (error) => {
        console.error('Proxy error:', error);
        res.writeHead(500, { ...CORS_HEADERS, 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Proxy error: ' + error.message }));
    });

    // Forward request body for POST/PUT
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk;
        });
        req.on('end', () => {
            proxyReq.write(body);
            proxyReq.end();
        });
    } else {
        proxyReq.end();
    }
});

server.listen(PORT, () => {
    console.log('\n========================================');
    console.log('🚀 Screeps Local Proxy läuft!');
    console.log('========================================');
    console.log(`Port: ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
    console.log('\nKonfiguriere im Dashboard:');
    console.log(`window.dashboard.api.setProxyUrl('http://localhost:${PORT}');`);
    console.log('\nStrg+C zum Beenden');
    console.log('========================================\n');
});
