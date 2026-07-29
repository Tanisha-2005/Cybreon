const axios = require('axios');
const tls = require('tls');

async function testGoogle() {
  const url = 'google.com';
  let score = 100;
  const missingHeaders = [];
  
  const hostname = url.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
  let sslDetails = null;
  try {
    sslDetails = await new Promise((resolve) => {
      const socket = tls.connect({ host: hostname, port: 443, servername: hostname, rejectUnauthorized: false }, () => {
        const cert = socket.getPeerCertificate();
        if (cert && cert.issuer) {
          resolve({ issuer: cert.issuer.O || cert.issuer.CN || 'Unknown', validTo: cert.valid_to });
        } else {
          resolve(null);
        }
        socket.end();
      });
      socket.on('error', () => resolve(null));
      socket.setTimeout(3000, () => { socket.destroy(); resolve(null); });
    });
  } catch (e) {}

  console.log('SSL:', sslDetails);

  if (!sslDetails) {
    score -= 30;
    missingHeaders.push('Missing/Invalid SSL Certificate');
  }

  const response = await axios.get(`https://${url}`).catch(e => e.response || e);
  const headers = response.headers || {};
  console.log('Headers:', headers);

  const requiredHeaders = [
    { key: 'strict-transport-security', penalty: 10, name: 'HSTS (Critical)' },
    { key: 'x-frame-options', penalty: 10, name: 'X-Frame-Options (Critical)' },
    { key: 'x-content-type-options', penalty: 5, name: 'X-Content-Type-Options' },
    { key: 'content-security-policy', penalty: 5, name: 'Content-Security-Policy' },
    { key: 'x-xss-protection', penalty: 2, name: 'X-XSS-Protection' },
    { key: 'referrer-policy', penalty: 2, name: 'Referrer-Policy' },
    { key: 'permissions-policy', penalty: 2, name: 'Permissions-Policy' }
  ];

  requiredHeaders.forEach(rh => {
    if (!headers[rh.key]) {
      score -= rh.penalty;
      missingHeaders.push(rh.name);
    }
  });

  if (headers['server'] && !headers['server'].includes('gws') && headers['server'].length > 10) {
    score -= 5;
    missingHeaders.push(`Server Exposed`);
  }
  if (headers['x-powered-by']) {
    score -= 5;
    missingHeaders.push(`X-Powered-By Exposed`);
  }

  console.log('Score:', score);
  console.log('Missing:', missingHeaders);
}

testGoogle();
