import http.server
import urllib.request
import urllib.parse
import json
import re
import ssl

class LiveHubHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed_path = urllib.parse.urlparse(self.path)
        if parsed_path.path == '/api/matches':
            self.handle_api_matches()
        elif parsed_path.path == '/api/proxy':
            self.handle_api_proxy(parsed_path.query)
        else:
            super().do_GET()

    def handle_api_matches(self):
        ctx = ssl._create_unverified_context()
        url = 'https://socoliven.cv/'
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5'
        }
        
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, context=ctx, timeout=8) as resp:
                html = resp.read().decode('utf-8', errors='replace')
                
            # Extract matches-data JSON script tag from HTML
            regex = r'<script\s+type=["\']application\/json["\']\s+id=["\']matches-data["\']>(.*?)</script>'
            match = re.search(regex, html, re.DOTALL)
            
            if not match:
                alt_regex = r'<script[^>]*id=["\']matches-data["\'][^>]*>(.*?)</script>'
                match = re.search(alt_regex, html, re.DOTALL)
                
            if match:
                matches_json = json.loads(match.group(1).strip())
                response_data = {
                    'success': True,
                    'matches': matches_json
                }
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps(response_data).encode('utf-8'))
            else:
                self.send_error_response(404, 'Matches data script tag not found in HTML')
        except Exception as e:
            self.send_error_response(500, f'Error fetching or parsing Socolive HTML: {str(e)}')

    def handle_api_proxy(self, query):
        params = urllib.parse.parse_qs(query)
        target_url = params.get('url', [None])[0]
        if not target_url:
            self.send_error_response(400, 'Missing url parameter')
            return

        ctx = ssl._create_unverified_context()
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': '*/*'
        }

        try:
            req = urllib.request.Request(target_url, headers=headers)
            with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
                content_type = resp.headers.get('Content-Type', '')
                
                final_url = resp.geturl()
                # Check if it is an HLS playlist
                if 'mpegurl' in content_type.lower() or 'application/x-mpegurl' in content_type.lower() or '.m3u8' in target_url or '.m3u8' in final_url:
                    body = resp.read().decode('utf-8', errors='replace')
                    lines = body.split('\n')
                    rewritten_lines = []
                    
                    for line in lines:
                        trimmed = line.strip()
                        if trimmed and not trimmed.startswith('#'):
                            # Resolve relative URL to absolute based on final redirected URL
                            absolute_url = urllib.parse.urljoin(final_url, trimmed)
                            # Wrap in proxy URL
                            host = self.headers.get('Host', 'localhost:8000')
                            rewritten_url = f"http://{host}/api/proxy?url={urllib.parse.quote(absolute_url)}"
                            rewritten_lines.append(rewritten_url)
                        else:
                            rewritten_lines.append(line)
                    
                    response_body = '\n'.join(rewritten_lines).encode('utf-8')
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/x-mpegURL')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    self.wfile.write(response_body)
                else:
                    # Pipe video segments (.ts) or redirects directly
                    self.send_response(200)
                    if content_type:
                        self.send_header('Content-Type', content_type)
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    
                    # Read and write chunks to prevent loading large files fully into memory
                    while True:
                        chunk = resp.read(65536)
                        if not chunk:
                            break
                        self.wfile.write(chunk)
        except Exception as e:
            self.send_error_response(500, f"Proxy error: {str(e)}")

    def send_error_response(self, code, message):
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        error_data = {
            'success': False,
            'error': message
        }
        self.wfile.write(json.dumps(error_data).encode('utf-8'))

if __name__ == '__main__':
    port = 8000
    print(f"Starting server on http://localhost:{port} ...")
    server = http.server.HTTPServer(('0.0.0.0', port), LiveHubHandler)
    server.serve_forever()
