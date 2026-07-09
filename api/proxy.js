const https = require('https');
const http = require('http');
const url = require('url');

function getStream(targetUrl, callback, redirectCount = 0) {
  if (redirectCount > 5) {
    return callback(new Error('Too many redirects'));
  }

  try {
    const parsedUrl = url.parse(targetUrl);
    const client = parsedUrl.protocol === 'https:' ? https : http;
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || (parsedUrl.protocol === 'https:' ? 443 : 80),
      path: parsedUrl.path,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': '*/*'
      }
    };

    client.get(options, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const redirectUrl = url.resolve(targetUrl, res.headers.location);
        getStream(redirectUrl, callback, redirectCount + 1);
      } else {
        callback(null, res, targetUrl);
      }
    }).on('error', (err) => {
      callback(err);
    });
  } catch (err) {
    callback(err);
  }
}

module.exports = async (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) {
    return res.status(400).send('Missing url parameter');
  }

  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  getStream(targetUrl, (err, response, finalUrl) => {
    if (err) {
      return res.status(500).send('Proxy request failed: ' + err.message);
    }

    const contentType = response.headers['content-type'] || '';
    
    // Check if it's an HLS playlist (.m3u8)
    if (contentType.includes('mpegurl') || contentType.includes('application/x-mpegURL') || finalUrl.includes('.m3u8')) {
      let body = '';
      response.on('data', (chunk) => { body += chunk; });
      response.on('end', () => {
        const lines = body.split('\n');
        const rewrittenLines = lines.map(line => {
          const trimmed = line.trim();
          if (trimmed && !trimmed.startsWith('#')) {
            // Resolve relative URLs to absolute relative to the FINAL redirected URL
            const absoluteUrl = url.resolve(finalUrl, trimmed);
            const host = req.headers.host || 'localhost:3000';
            const protocol = req.headers['x-forwarded-proto'] || 'http';
            return `${protocol}://${host}/api/proxy?url=${encodeURIComponent(absoluteUrl)}`;
          }
          return line;
        });
        res.setHeader('Content-Type', 'application/x-mpegURL');
        res.status(200).send(rewrittenLines.join('\n'));
      });
    } else {
      // Pipe video chunks (.ts) or redirects directly
      if (contentType) {
        res.setHeader('Content-Type', contentType);
      }
      response.pipe(res);
    }
  });
};
