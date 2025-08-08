#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo "Testing SSL Certificate Configuration..."

# 1. Check if certificate exists
if [ -f "/etc/letsencrypt/live/your-domain.com/fullchain.pem" ]; then
    echo -e "${GREEN}✓ SSL certificate files exist${NC}"
else
    echo -e "${RED}✗ SSL certificate files not found${NC}"
fi

# 2. Check certificate expiration
echo -e "\nChecking certificate expiration:"
sudo certbot certificates

# 3. Test Nginx configuration
echo -e "\nTesting Nginx configuration:"
sudo nginx -t

# 4. Check if Nginx is running
echo -e "\nChecking Nginx status:"
sudo systemctl status nginx

# 5. Test SSL connection using OpenSSL
echo -e "\nTesting SSL connection:"
echo | openssl s_client -connect your-domain.com:443 -servername your-domain.com 2>/dev/null | openssl x509 -noout -dates

# 6. Test HTTPS endpoint
echo -e "\nTesting HTTPS endpoint:"
curl -I https://your-domain.com

# 7. Check SSL Labs grade (if curl is available)
echo -e "\nChecking SSL Labs grade (this may take a moment):"
curl -s "https://www.ssllabs.com/ssltest/analyze.html?d=your-domain.com&startNew=off&latest=on" | grep -o "Grade [A-F][+-]" 