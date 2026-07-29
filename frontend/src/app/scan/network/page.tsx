"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/lib/constants";
import { Network, Activity, ShieldCheck, AlertTriangle, Download } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function NetworkScanner() {
  const { user } = useAuth();
  const [host, setHost] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!host) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${API_BASE_URL}/scan/network`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.token}`
        },
        body: JSON.stringify({ host }),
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
    doc.text("Cybreon Security Platform - Network Threat Report", 14, 15);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Target: ${host}`, 14, 22);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
    
    doc.text(`Security Score: ${result.score}/100`, 14, 40);
    doc.text(`Risk Level: ${result.riskLevel}`, 14, 46);

    const portData = result.details.checkedPorts.map((port: number) => {
      const isOpen = result.details.openPorts.includes(port);
      const banner = result.details.banners && result.details.banners[port] ? result.details.banners[port] : "N/A";
      return [port.toString(), isOpen ? "OPEN" : "CLOSED", banner];
    });
    
    autoTable(doc, {
      startY: 55,
      head: [['Port', 'Status', 'Banner Grabbing']],
      body: portData,
    });
    
    doc.save(`cybreon-network-report.pdf`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(245,158,11,0.1)] flex items-center justify-center border border-[var(--warning)] glow-warning">
          <Network className="w-6 h-6 text-[var(--warning)]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Network Security Recon</h1>
          <p className="text-sm text-gray-400">Map open ports and identify structural vulnerabilities</p>
        </div>
      </div>

      <CyberCard title="Target IP / Hostname" glowColor="warning">
        <form onSubmit={handleScan} className="flex gap-4 mt-4">
          <div className="relative flex-1 group">
            <Activity className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[var(--warning)] transition-colors" />
            <input
              type="text"
              placeholder="e.g. 192.168.1.1 or example.com"
              value={host}
              onChange={(e) => setHost(e.target.value)}
              required
              className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] rounded-lg py-4 pl-12 pr-4 text-gray-200 focus:outline-none focus:border-[var(--warning)] focus:ring-[var(--warning)] focus:bg-[rgba(245,158,11,0.05)] transition-all font-mono"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="px-8 bg-[var(--warning)] text-black font-bold uppercase tracking-widest rounded-lg hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <span className="animate-pulse">Probing Nodes...</span> : "Execute"}
          </motion.button>
        </form>
      </CyberCard>

      {result && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <CyberCard title="Topological Analysis" glowColor={result.score < 50 ? "danger" : result.score < 80 ? "warning" : "primary"}>
            <div className="flex justify-end mb-2">
               <button onClick={exportPDF} className="flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--warning)] border border-[var(--warning)]/30 rounded hover:bg-[var(--warning)]/10 transition-colors">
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
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Network Score</div>
                
                {result.score < 50 ? <AlertTriangle className="w-12 h-12 text-red-500" /> : <ShieldCheck className="w-12 h-12 text-[var(--primary)]" />}
                <div className="mt-2 text-sm font-bold uppercase tracking-widest text-white">
                  Risk Level: {result.riskLevel}
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">Port Configuration</h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
                    {result.details.checkedPorts.map((port: number) => {
                      const isOpen = result.details.openPorts.includes(port);
                      const isDanger = port === 21 || port === 23; // FTP/Telnet
                      const banner = result.details.banners && result.details.banners[port];
                      
                      return (
                        <div key={port} className={`p-3 rounded-lg border flex flex-col items-center justify-center ${
                          isOpen 
                            ? isDanger ? 'bg-red-500/10 border-red-500/30' : 'bg-yellow-500/10 border-yellow-500/30'
                            : 'bg-green-500/10 border-green-500/30'
                        }`}>
                          <span className="text-lg font-mono font-bold text-gray-200">:{port}</span>
                          <span className={`text-[10px] uppercase tracking-widest font-bold mt-1 ${
                            isOpen 
                              ? isDanger ? 'text-red-400' : 'text-yellow-400'
                              : 'text-green-400'
                          }`}>
                            {isOpen ? 'OPEN' : 'CLOSED'}
                          </span>
                          {banner && (
                            <span className="text-[8px] text-gray-400 font-mono text-center mt-2 border-t border-gray-600/30 pt-1 w-full break-all">
                              {banner}
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

            </div>
          </CyberCard>
        </motion.div>
      )}
    </motion.div>
  );
}
