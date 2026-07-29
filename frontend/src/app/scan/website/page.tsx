"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/lib/constants";
import { Globe, Search, ShieldCheck, AlertTriangle, Download } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function WebsiteScanner() {
  const { user } = useAuth();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${API_BASE_URL}/scan/website`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.token}`
        },
        body: JSON.stringify({ url }),
      });
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.text("Cybreon Security Platform - Website Threat Report", 14, 15);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Target: ${url}`, 14, 22);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
    
    doc.text(`Security Score: ${result.score}/100`, 14, 40);
    doc.text(`Risk Level: ${result.riskLevel}`, 14, 46);

    const missingData = result.details.missingHeaders.map((h: string) => [h, "Missing"]);
    
    autoTable(doc, {
      startY: 55,
      head: [['Vulnerability / Missing Header', 'Status']],
      body: missingData.length > 0 ? missingData : [['None', 'Secure']],
    });
    
    doc.save(`cybreon-website-report.pdf`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(0,255,204,0.1)] flex items-center justify-center border border-[var(--primary)] glow-primary">
          <Globe className="w-6 h-6 text-[var(--primary)]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Website Scanner</h1>
          <p className="text-sm text-gray-400">Analyze HTTP security headers and SSL anomalies</p>
        </div>
      </div>

      <CyberCard title="Target Specification" glowColor="primary">
        <form onSubmit={handleScan} className="flex gap-4 mt-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[var(--primary)] transition-colors" />
            <input
              type="text"
              placeholder="e.g. google.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] rounded-lg py-4 pl-12 pr-4 text-gray-200 focus:outline-none focus:border-[var(--primary)] focus:ring-[var(--primary)] focus:bg-[rgba(0,255,204,0.05)] transition-all font-mono"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="px-8 bg-[var(--primary)] text-black font-bold uppercase tracking-widest rounded-lg hover:shadow-[0_0_15px_rgba(0,255,204,0.5)] transition-all disabled:opacity-50"
          >
            {loading ? "Scanning..." : "Execute"}
          </motion.button>
        </form>
      </CyberCard>

      {result && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <CyberCard title="Forensic Analysis Report" glowColor={result.score < 50 ? "danger" : result.score < 80 ? "warning" : "primary"}>
            <div className="flex justify-end mb-2">
               <button onClick={exportPDF} className="flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--primary)] border border-[var(--primary)]/30 rounded hover:bg-[var(--primary)]/10 transition-colors">
                  <Download className="w-4 h-4" /> Download PDF Report
               </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              
              <div className="md:col-span-1 border border-[var(--border-color)] bg-black/40 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                <div className={`text-5xl font-black mb-2 ${
                  result.score < 50 ? 'text-red-500 glow-text-danger' : 
                  result.score < 80 ? 'text-yellow-500 glow-text-warning' : 
                  'text-[var(--primary)] glow-text-primary'
                }`}>
                  {result.score}/100
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Security Score</div>
                
                {result.score < 50 ? <AlertTriangle className="w-12 h-12 text-red-500" /> : <ShieldCheck className="w-12 h-12 text-[var(--primary)]" />}
                <div className="mt-2 text-sm font-bold uppercase tracking-widest text-white">
                  Risk Level: {result.riskLevel}
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">Connection Telemetry</h3>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">Response Status</span>
                    <span className="text-green-400 font-mono text-sm">{result.details.status} OK</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">Latency</span>
                    <span className="text-gray-300 font-mono text-sm">{result.details.responseTime} ms</span>
                  </div>
                </div>

                {result.details.ssl && (
                  <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                    <h3 className="text-sm font-bold text-[var(--primary)] uppercase tracking-widest mb-2 border-b border-[var(--primary)]/30 pb-2">SSL/TLS Forensics</h3>
                    <div className="flex justify-between items-center py-1">
                      <span className="text-gray-500 text-xs font-mono">Issuer</span>
                      <span className="text-gray-300 font-mono text-sm">{result.details.ssl.issuer}</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span className="text-gray-500 text-xs font-mono">Valid To</span>
                      <span className="text-gray-300 font-mono text-xs">{new Date(result.details.ssl.validTo).toLocaleDateString()}</span>
                    </div>
                    <div className="flex flex-col py-1">
                      <span className="text-gray-500 text-xs font-mono mb-1">Certificate Fingerprint</span>
                      <span className="text-gray-400 font-mono text-[9px] break-all">{result.details.ssl.fingerprint}</span>
                    </div>
                  </div>
                )}

                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">Vulnerabilities (Missing Headers)</h3>
                  {result.details.missingHeaders.length === 0 ? (
                    <div className="text-green-400 text-xs font-mono flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" /> All critical headers present.
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {result.details.missingHeaders.map((header: string) => (
                        <li key={header} className="text-red-400 text-xs font-mono bg-red-500/10 px-3 py-2 rounded flex justify-between items-center">
                          <span>{header}</span>
                          <span className="text-[10px] uppercase font-bold text-red-500">Missing</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

            </div>
          </CyberCard>
        </motion.div>
      )}
    </motion.div>
  );
}
