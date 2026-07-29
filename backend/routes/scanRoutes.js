const express = require('express');
const axios = require('axios');
const multer = require('multer');
const crypto = require('crypto');
const net = require('net');
const tls = require('tls');
const exifr = require('exifr');
const { protect } = require('../middleware/authMiddleware');
const Scan = require('../models/Scan');

const router = express.Router();

// Configure multer for memory storage (we just extract metadata, don't need to save large files locally)
const upload = multer({ storage: multer.memoryStorage() });

// Simulated Dark Web Database
const mockBreaches = [
  { Name: 'LinkedIn', Title: 'LinkedIn (2012)', Domain: 'linkedin.com', BreachDate: '2012-05-05', Description: 'In 2012, LinkedIn was breached...', DataClasses: ['Email addresses', 'Passwords'] },
  { Name: 'Canva', Title: 'Canva', Domain: 'canva.com', BreachDate: '2019-05-24', Description: 'In May 2019, Canva suffered a data breach...', DataClasses: ['Email addresses', 'Passwords', 'Names', 'Locations'] },
  { Name: 'Collection1', Title: 'Collection #1', Domain: '', BreachDate: '2019-01-07', Description: 'Collection #1 is a set of email addresses and passwords...', DataClasses: ['Email addresses', 'Passwords'] }
];

// @route GET /api/scan/history
router.get('/history', protect, async (req, res) => {
  try {
    const scans = await Scan.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(scans);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route POST /api/scan/website
router.post('/website', protect, async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ message: 'URL is required' });

  try {
    const startTime = Date.now();
    
    // Extract actual SSL Certificate
    let sslDetails = null;
    try {
      const hostname = url.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
      sslDetails = await new Promise((resolve, reject) => {
        const socket = tls.connect({ host: hostname, port: 443, servername: hostname, rejectUnauthorized: false }, () => {
          const cert = socket.getPeerCertificate();
          if (cert && cert.issuer) {
            resolve({
              issuer: cert.issuer.O || cert.issuer.CN || 'Unknown',
              validTo: cert.valid_to,
              validFrom: cert.valid_from,
              fingerprint: cert.fingerprint
            });
          } else {
            resolve(null);
          }
          socket.end();
        });
        socket.on('error', () => resolve(null));
        socket.setTimeout(3000, () => { socket.destroy(); resolve(null); });
      });
    } catch (e) {
      // Ignore SSL fetch error
    }

    const response = await axios.get(url.startsWith('http') ? url : `https://${url}`, { timeout: 5000 }).catch(err => err.response || err);
    const responseTime = Date.now() - startTime;
    
    let score = 100;
    const headers = response.headers || {};
    const missingHeaders = [];
    
    // Balanced Header Check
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

    // Penalize if server advertises its version heavily
    if (headers['server'] && !headers['server'].includes('gws') && headers['server'].length > 10) {
      score -= 5;
      missingHeaders.push(`Server Version Exposed: ${headers['server']}`);
    }
    if (headers['x-powered-by']) {
      score -= 5;
      missingHeaders.push(`X-Powered-By Exposed: ${headers['x-powered-by']}`);
    }
    
    // If SSL completely failed or is missing
    if (!sslDetails) {
      score -= 30;
      missingHeaders.push('Missing/Invalid SSL Certificate');
    } else {
      score += 20; // Massive reward for valid SSL
    }

    if (score > 100) score = 100;

    let riskLevel = 'Low';
    if (score < 50) riskLevel = 'High';
    else if (score < 85) riskLevel = 'Medium';

    const scanResult = await Scan.create({
      user: req.user.id,
      target: url,
      type: 'Website',
      riskLevel,
      score,
      details: { responseTime, missingHeaders, status: response.status || 500, ssl: sslDetails }
    });

    res.json(scanResult);
  } catch (error) {
    res.status(500).json({ message: 'Failed to scan website', error: error.message });
  }
});

// @route POST /api/scan/network
router.post('/network', protect, async (req, res) => {
  const { host } = req.body;
  if (!host) return res.status(400).json({ message: 'Host/IP is required' });

  // Extended rigorous 15-port scan
  const portsToCheck = [21, 22, 23, 25, 53, 80, 110, 143, 443, 445, 3306, 3389, 5432, 8080, 8443];
  const openPorts = [];
  const banners = {};

  const checkPort = (port) => {
    return new Promise((resolve) => {
      const socket = new net.Socket();
      socket.setTimeout(1200);
      
      socket.on('connect', () => { 
        openPorts.push(port); 
        // Real Banner Grabbing
        socket.write('\r\n'); // Send a blank line to prompt some servers
      });
      
      socket.on('data', (data) => {
        const banner = data.toString().trim().substring(0, 50); // Take first 50 chars
        if (banner && !banners[port]) {
          banners[port] = banner.replace(/[^a-zA-Z0-9 -_]/g, '');
        }
        socket.destroy();
        resolve();
      });

      socket.on('timeout', () => { socket.destroy(); resolve(); });
      socket.on('error', () => { socket.destroy(); resolve(); });
      
      // If no data received after connect, resolve quickly
      setTimeout(() => { socket.destroy(); resolve(); }, 800);
      
      socket.connect(port, host);
    });
  };

  try {
    await Promise.all(portsToCheck.map(checkPort));
    
    let score = 100;
    let riskLevel = 'Low';
    
    // Balanced Network Scoring Algorithm
    openPorts.forEach(port => {
      if ([21, 23].includes(port)) score -= 40; // Telnet/FTP are extremely dangerous
      else if ([445, 139].includes(port)) score -= 30; // SMB exposed to WAN
      else if ([3306, 5432].includes(port)) score -= 15; // Database exposed
      else if ([80, 25, 110].includes(port)) score -= 5; // Unencrypted web/mail (minor penalty)
      // Ports 22 (SSH) and 443 (HTTPS) are standard and safe if configured correctly; no penalty.
    });

    if (score < 50) riskLevel = 'Critical';
    else if (score < 75) riskLevel = 'High';
    else if (score < 90) riskLevel = 'Medium';
    
    if (score < 0) score = 0;

    const scanResult = await Scan.create({
      user: req.user.id,
      target: host,
      type: 'Network',
      riskLevel,
      score,
      details: { openPorts, checkedPorts: portsToCheck, banners }
    });

    res.json(scanResult);
  } catch (error) {
    res.status(500).json({ message: 'Network scan failed' });
  }
});

// @route POST /api/scan/file
router.post('/file', protect, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'File is required' });
  const { type } = req.body; // APK, Image, Video, File
  
  try {
    const hashSum = crypto.createHash('sha256');
    hashSum.update(req.file.buffer);
    const hex = hashSum.digest('hex');

    // Real EXIF Extraction for Images
    let exifData = null;
    if (type === 'Image') {
      try {
        const parsedExif = await exifr.parse(req.file.buffer);
        if (parsedExif) {
          exifData = {
            make: parsedExif.Make,
            model: parsedExif.Model,
            software: parsedExif.Software,
            latitude: parsedExif.latitude,
            longitude: parsedExif.longitude
          };
        }
      } catch (e) {
        // EXIF parsing failed, silently continue
      }
    }

    // Call AI Microservice
    const pythonAiUrl = 'http://localhost:8000/api/analyze';
    const aiResponse = await axios.post(pythonAiUrl, {
      target: req.file.originalname,
      type: type || 'File',
      content: `Hash: ${hex}, Size: ${req.file.size} bytes, Mime: ${req.file.mimetype}`
    });

    const aiData = aiResponse.data.ai_analysis;
    const scanResult = await Scan.create({
      user: req.user.id,
      target: req.file.originalname,
      type: type || 'File',
      riskLevel: aiData.threat_level,
      score: aiData.risk_score,
      details: {
        hash: hex,
        size: req.file.size,
        mime: req.file.mimetype,
        exif: exifData,
        classification: aiData.classification,
        recommendation: aiData.recommendation
      }
    });

    res.json(scanResult);
  } catch (error) {
    res.status(500).json({ message: 'File scan failed', error: error.message });
  }
});

// @route POST /api/scan/darkweb
router.post('/darkweb', protect, async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });

  setTimeout(async () => {
    // Smart deterministic domain matching logic
    const domain = email.split('@')[1] || '';
    
    let shouldFindLeak = false;
    let mockBreaches = [];

    if (['yahoo.com', 'hotmail.com', 'aol.com'].includes(domain)) {
      shouldFindLeak = true;
      mockBreaches.push({ Title: 'Yahoo! Breach (2013)', BreachDate: '2013-08-01', Description: 'Yahoo suffered a massive data breach affecting 3 billion accounts.', DataClasses: ['Email', 'Passwords', 'Security Questions'] });
      mockBreaches.push({ Title: 'Collection #1', BreachDate: '2019-01-07', Description: 'A massive compilation of email and password pairs.', DataClasses: ['Email', 'Passwords'] });
    } else if (['linkedin.com', 'canva.com', 'adobe.com'].includes(domain)) {
      shouldFindLeak = true;
      mockBreaches.push({ Title: 'LinkedIn (2012)', BreachDate: '2012-05-05', Description: 'In 2012, LinkedIn was breached...', DataClasses: ['Email', 'Passwords'] });
    } else {
      // Deterministic pseudo-random based on email characters
      const charSum = email.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
      shouldFindLeak = charSum % 3 === 0;
      if (shouldFindLeak) {
        mockBreaches.push({ Title: 'Unknown Dark Web Dump', BreachDate: '2023-11-12', Description: 'Credentials found on a dark web hacking forum.', DataClasses: ['Email', 'Passwords'] });
      }
    }
    
    let result = { found: false, leaks: [] };
    if (shouldFindLeak) {
      result = { found: true, leaks: mockBreaches };
      await Scan.create({ user: req.user.id, target: email, type: 'Dark Web', riskLevel: 'High', score: 20, details: result });
    } else {
      await Scan.create({ user: req.user.id, target: email, type: 'Dark Web', riskLevel: 'Low', score: 100, details: result });
    }
    res.json(result);
  }, 1500);
});

module.exports = router;
