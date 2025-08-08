const https = require('https');
const tls = require('tls');
const fs = require('fs');

const domain = 'your-domain.com';
const port = 443;

// Test 1: Basic HTTPS request
console.log('Test 1: Making HTTPS request...');
https.get(`https://${domain}`, (res) => {
    console.log('Status Code:', res.statusCode);
    console.log('Headers:', res.headers);
    console.log('SSL/TLS Protocol:', res.socket.getProtocol());
    console.log('Cipher:', res.socket.getCipher());
}).on('error', (err) => {
    console.error('HTTPS Request Error:', err.message);
});

// Test 2: TLS Connection Test
console.log('\nTest 2: Testing TLS connection...');
const socket = tls.connect({
    host: domain,
    port: port,
    servername: domain,
    rejectUnauthorized: true
}, () => {
    console.log('Connected successfully!');
    console.log('Protocol:', socket.getProtocol());
    console.log('Cipher:', socket.getCipher());
    console.log('Certificate:', socket.getPeerCertificate());
    socket.end();
});

socket.on('error', (err) => {
    console.error('TLS Connection Error:', err.message);
});

// Test 3: Certificate File Check
console.log('\nTest 3: Checking certificate files...');
const certPath = '/etc/letsencrypt/live/your-domain.com/fullchain.pem';
try {
    if (fs.existsSync(certPath)) {
        const stats = fs.statSync(certPath);
        console.log('Certificate file exists');
        console.log('Last modified:', stats.mtime);
        console.log('File size:', stats.size, 'bytes');
    } else {
        console.log('Certificate file not found');
    }
} catch (err) {
    console.error('Error checking certificate file:', err.message);
}

// Test 4: Check SSL Labs API (requires API key)
console.log('\nTest 4: Checking SSL Labs grade...');
// Note: This requires an SSL Labs API key
// You can get one from https://dev.ssllabs.com/ssltest/analyze.html
const apiKey = 'YOUR_SSL_LABS_API_KEY'; // Replace with your API key
https.get(`https://api.ssllabs.com/api/v3/analyze?host=${domain}&startNew=off&fromCache=on&apiKey=${apiKey}`, (res) => {
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        try {
            const result = JSON.parse(data);
            console.log('SSL Labs Grade:', result.endpoints[0]?.grade || 'Not available');
        } catch (err) {
            console.error('Error parsing SSL Labs response:', err.message);
        }
    });
}).on('error', (err) => {
    console.error('SSL Labs API Error:', err.message);
}); 