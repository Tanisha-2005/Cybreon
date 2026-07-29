# Cybreon - Automated Cyber Threat Intelligence Platform 🛡️

**Cybreon** is an advanced, 3-tier microservices-based cybersecurity platform designed for rapid threat hunting, vulnerability assessment, and static malware detection. Engineered with a premium Enterprise "Stealth Glassmorphism" UI, Cybreon unifies multiple security auditing tools into a single, seamless dashboard.

## 🟢 Live Project Demo
The platform is fully deployed and accessible live:
- **Client Interface (Web App): [https://cybreon-frontend.onrender.com](https://cybreon-frontend.onrender.com)**
- **AI Core API:** `https://cybreon-ai-core.onrender.com`
- **Backend Node API:** Hosted privately

## 🚀 Key Features

* **🌐 Web Application Forensics:** Deep inspection of HTTP Security Headers (HSTS, XSS) and raw TCP extraction of SSL/TLS Certificates.
* **📡 Network Topology & Recon:** Active TCP handshakes across 15 critical target ports to identify open vectors, alongside payload-based **Banner Grabbing** to detect vulnerable software versions (FTP, Telnet, SMB).
* **🧠 Static Malware & APK Analysis:** A custom-built, dependency-free Python Deterministic Decision Tree engine. It evaluates SHA-256 hash entropy, MIME spoofing, and file size anomalies to instantly quarantine dropper stubs and obfuscated payloads.
* **👁️ Dark Web OSINT:** Deterministic simulation of dark net data breach databases (e.g., HIBP) to map exposed organizational credentials based on domain structures.
* **📄 PDF Forensic Reporting:** Immediate one-click generation of professional security audit reports via `jsPDF`.

## 🏗️ Microservices Architecture

Cybreon operates on a strict separation of concerns across three specialized layers:

1. **Client Interface (Next.js 14):** Handles all visual data representation using Tailwind CSS, Framer Motion, and React Server Components.
2. **API Gateway (Node.js/Express):** Manages MongoDB Atlas data persistence, JWT Bearer token authentication, and executes raw Node `net` and `tls` sockets for network reconnaissance.
3. **ML/AI Core (Python FastAPI):** A high-performance Python microservice dedicated purely to mathematical heuristic analysis and threat probability scoring.

## ⚙️ Local Development Setup

To run this platform locally, you will need to boot up all three microservices.

### 1. Start the API Gateway (Backend)
```bash
cd backend
npm install
# Ensure you have a .env file with MONGODB_URI and JWT_SECRET
node server.js
```
*(Runs on http://localhost:5000)*

### 2. Start the AI Engine (Python)
```bash
cd ai-services
# No heavy external dependencies (scikit-learn/numpy removed for stability)
pip install fastapi uvicorn pydantic
python main.py
```
*(Runs on http://localhost:8000)*

### 3. Start the Client Interface (Frontend)
```bash
cd frontend
npm install
npm run dev
```
*(Runs on http://localhost:3000)*

## 🔐 Security & Privacy
This repository strictly ignores `.env` files. Ensure you provision your own MongoDB Atlas cluster and set your own secure cryptographic keys before deploying to production.

---
*Built as a flagship capstone project for advanced cybersecurity curriculum.*
