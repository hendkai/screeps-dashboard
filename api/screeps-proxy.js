/**
 * Screeps API Proxy - Serverless Function
 *
 * This proxy forwards requests to the Screeps API to avoid CORS issues.
 * Works with Vercel, Netlify, and other serverless platforms.
 *
 * Deploy to Vercel: vercel deploy
 * Deploy to Netlify: netlify deploy
 */

// CORS headers for allowing browser requests
const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Token, X-Username, X-Password',
    'Access-Control-Max-Age': '86400',
};

/**
 * Main handler function
 */
module.exports = async (req, res) => {
    // Handle preflight OPTIONS request
    if (req.method === 'OPTIONS') {
        res.status(200).set(CORS_HEADERS).send('');
        return;
    }

    try {
        // Extract parameters from query string
        const { endpoint, shard } = req.query;

        if (!endpoint) {
            return res.status(400).set(CORS_HEADERS).json({
                error: 'Missing endpoint parameter'
            });
        }

        // Build Screeps API URL
        let screepsUrl = `https://screeps.com/api/${endpoint}`;
        if (shard) {
            screepsUrl += (endpoint.includes('?') ? '&' : '?') + `shard=${shard}`;
        }

        // Extract auth from headers
        const token = req.headers['x-token'];
        const username = req.headers['x-username'];
        const password = req.headers['x-password'];

        if (!token && (!username || !password)) {
            return res.status(401).set(CORS_HEADERS).json({
                error: 'Missing authentication (X-Token or X-Username/X-Password)'
            });
        }

        // Build headers for Screeps API
        const screepsHeaders = {
            'Content-Type': 'application/json',
        };

        if (token) {
            screepsHeaders['X-Token'] = token;
        } else {
            screepsHeaders['X-Username'] = username;
            screepsHeaders['X-Password'] = password;
        }

        // Forward request to Screeps API
        const screepsResponse = await fetch(screepsUrl, {
            method: req.method,
            headers: screepsHeaders,
            body: req.method !== 'GET' && req.method !== 'HEAD'
                ? JSON.stringify(req.body)
                : undefined,
        });

        // Get response data
        const data = await screepsResponse.json();

        // Forward response
        res.status(screepsResponse.status)
           .set(CORS_HEADERS)
           .json(data);

    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).set(CORS_HEADERS).json({
            error: 'Proxy error: ' + error.message
        });
    }
};
