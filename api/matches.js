const https = require('https');

module.exports = async (req, res) => {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const options = {
    hostname: 'socoliven.cv',
    port: 443,
    path: '/',
    method: 'GET',
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5'
    }
  };

  https.get(options, (response) => {
    let data = '';

    response.on('data', (chunk) => {
      data += chunk;
    });

    response.on('end', () => {
      try {
        // Extract <script type="application/json" id="matches-data">...</script>
        const regex = /<script\s+type=["']application\/json["']\s+id=["']matches-data["']>([\s\S]*?)<\/script>/;
        const match = data.match(regex);

        if (match && match[1]) {
          const matchesJson = JSON.parse(match[1].trim());
          return res.status(200).json({
            success: true,
            matches: matchesJson
          });
        } else {
          // Fallback check in case the script tag uses double quotes or different casing
          const altRegex = /<script[^>]*id=["']matches-data["'][^>]*>([\s\S]*?)<\/script>/;
          const altMatch = data.match(altRegex);
          if (altMatch && altMatch[1]) {
            const matchesJson = JSON.parse(altMatch[1].trim());
            return res.status(200).json({
              success: true,
              matches: matchesJson
            });
          }
          return res.status(404).json({
            success: false,
            error: 'Matches data script tag not found in HTML'
          });
        }
      } catch (err) {
        return res.status(500).json({
          success: false,
          error: 'Error parsing Socolive HTML payload',
          details: err.message
        });
      }
    });

  }).on('error', (err) => {
    return res.status(500).json({
      success: false,
      error: 'Failed to request Socolive home page',
      details: err.message
    });
  });
};
