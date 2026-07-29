"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Server, Brain, Globe, ArrowRight, 
  Layers, ShieldAlert, Network, Smartphone, 
  Eye, Terminal, Code, Target, Zap, Rocket, CheckCircle
} from "lucide-react";
import CyberCard from "@/components/CyberCard";

export default function ProjectShowcasePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={containerVariants} 
      className="space-y-10 pb-12"
    >
      
      {/* 1. Hero / Mission Statement */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4 border-b border-[var(--border-color)] pb-8">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-[rgba(0,255,204,0.1)] flex items-center justify-center border border-[var(--primary)] glow-primary shrink-0 mt-1">
            <ShieldAlert className="w-8 h-8 text-[var(--primary)]" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight uppercase">About Cybreon</h1>
            <p className="text-sm text-[var(--primary)] font-mono mt-1 tracking-widest uppercase font-bold">
              Automated Cybersecurity & Threat Intelligence Platform
            </p>
            <p className="text-sm text-gray-400 mt-4 max-w-3xl leading-relaxed">
              Welcome to Cybreon. This platform was built to bridge the gap between complex, hard-to-use 
              cybersecurity tools and intuitive, automated threat hunting. Cybreon empowers security analysts, 
              developers, and organizations to instantly scan websites, networks, and files for vulnerabilities 
              through a single, unified enterprise dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Problem & Solution */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CyberCard title="The Problem" glowColor="danger">
          <div className="flex gap-4 p-2 mt-2">
            <Target className="w-8 h-8 text-red-500 shrink-0" />
            <p className="text-sm text-gray-400 leading-relaxed">
              Traditional vulnerability assessment requires multiple disjointed tools (Nmap, VirusTotal, SSL Labs) and deep command-line expertise. This creates a massive time delay for developers and analysts trying to quickly secure their infrastructure, leaving networks exposed to automated botnets and zero-day attacks.
            </p>
          </div>
        </CyberCard>
        
        <CyberCard title="The Cybreon Solution" glowColor="primary">
          <div className="flex gap-4 p-2 mt-2">
            <Zap className="w-8 h-8 text-[var(--primary)] shrink-0" />
            <p className="text-sm text-gray-400 leading-relaxed">
              Cybreon unifies Network Port Scanning, HTTP Header Forensics, Dark Web OSINT, and AI-driven Malware Analysis into one seamless web application. It automates complex networking commands and presents the data in clear, exportable PDF reports, saving hours of manual security auditing.
            </p>
          </div>
        </CyberCard>
      </motion.div>

      {/* 3. Primary Use Cases */}
      <motion.div variants={itemVariants} className="pt-4">
        <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-[var(--secondary)]" /> Primary Use Cases
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-[var(--border-color)] bg-black/30 p-5 rounded-xl">
            <h3 className="text-white font-bold mb-2">Web Application Security</h3>
            <p className="text-xs text-gray-400 leading-relaxed">System administrators can run quick audits on their domains to ensure SSL/TLS certificates are valid and critical security headers (like HSTS and X-Frame-Options) are strictly enforced to prevent XSS and Clickjacking.</p>
          </div>
          <div className="border border-[var(--border-color)] bg-black/30 p-5 rounded-xl">
            <h3 className="text-white font-bold mb-2">Network Reconnaissance</h3>
            <p className="text-xs text-gray-400 leading-relaxed">IT engineers can actively probe their internal IPs to map exposed ports. The system performs banner grabbing to identify outdated FTP or SMB services running on the network that could be exploited.</p>
          </div>
          <div className="border border-[var(--border-color)] bg-black/30 p-5 rounded-xl">
            <h3 className="text-white font-bold mb-2">Automated Malware Analysis</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Users can upload suspicious APKs, scripts, or media files. Cybreon’s backend AI evaluates file entropy, metadata anomalies, and MIME spoofing to instantly quarantine dangerous files.</p>
          </div>
        </div>
      </motion.div>

      {/* 4. Tech Stack & Architecture (High Level) */}
      <motion.div variants={itemVariants} className="pt-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-[var(--primary)]" /> How it is Built (Architecture)
        </h2>
        <p className="text-sm text-gray-400 mb-6 max-w-4xl">
          Cybreon is engineered on a modern 3-Tier Microservices architecture. This ensures high scalability, 
          separation of concerns, and the ability to process heavy machine learning tasks without blocking the web server.
        </p>

        <CyberCard title="Microservices Topology" glowColor="primary">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 p-4 mt-2">
            
            {/* Frontend */}
            <div className="w-full lg:w-1/3 p-6 border border-[var(--primary)]/50 bg-[var(--primary)]/5 rounded-xl relative overflow-hidden group">
              <div className="flex items-center gap-3 mb-4">
                <Code className="w-8 h-8 text-[var(--primary)]" />
                <h2 className="text-lg font-bold text-white uppercase tracking-widest">1. Frontend UI</h2>
              </div>
              <p className="text-xs text-gray-400 font-mono mb-2">Built with Next.js & React</p>
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• Glassmorphism Design System (Tailwind)</li>
                <li>• Real-time data visualization</li>
                <li>• jsPDF for forensic report generation</li>
              </ul>
            </div>

            <ArrowRight className="w-8 h-8 text-gray-600 hidden lg:block" />

            {/* Backend Node.js */}
            <div className="w-full lg:w-1/3 p-6 border border-purple-500/50 bg-purple-500/5 rounded-xl relative overflow-hidden group">
              <div className="flex items-center gap-3 mb-4">
                <Server className="w-8 h-8 text-purple-400" />
                <h2 className="text-lg font-bold text-white uppercase tracking-widest">2. API Gateway</h2>
              </div>
              <p className="text-xs text-gray-400 font-mono mb-2">Built with Node.js & Express</p>
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• JWT Authentication & MongoDB storage</li>
                <li>• Raw TCP Sockets for Network Scans</li>
                <li>• Orchestrates requests to the AI engine</li>
              </ul>
            </div>

            <ArrowRight className="w-8 h-8 text-gray-600 hidden lg:block" />

            {/* Python ML Core */}
            <div className="w-full lg:w-1/3 p-6 border border-[var(--secondary)]/50 bg-[var(--secondary)]/5 rounded-xl relative overflow-hidden group">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-8 h-8 text-[var(--secondary)]" />
                <h2 className="text-lg font-bold text-white uppercase tracking-widest">3. AI Engine</h2>
              </div>
              <p className="text-xs text-gray-400 font-mono mb-2">Built with Python & FastAPI</p>
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• High-performance threat classification</li>
                <li>• Evaluates Hash Entropy and MIME data</li>
                <li>• Custom Heuristic Decision Trees</li>
              </ul>
            </div>

          </div>
        </CyberCard>
      </motion.div>

      {/* 5. Future Scope */}
      <motion.div variants={itemVariants} className="pt-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
          <Rocket className="w-5 h-5 text-[var(--warning)]" /> Future Scope
        </h2>
        <CyberCard title="Roadmap" glowColor="warning">
          <ul className="space-y-3 mt-2 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--warning)]"></span>
              Integration of live global threat maps to visualize active cyber attacks in 3D.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--warning)]"></span>
              Implementation of an automated "One-Click Audit" for comprehensive infrastructure assessment.
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--warning)]"></span>
              Adding a Generative AI chatbot to assist users in understanding technical security reports.
            </li>
          </ul>
        </CyberCard>
      </motion.div>
      
    </motion.div>
  );
}
