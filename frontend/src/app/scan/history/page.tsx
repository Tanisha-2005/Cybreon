"use client";

import React, { useState, useEffect } from "react";
import { ShieldAlert, Download } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";
import { API_BASE_URL } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ScanHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, [user]);

  const fetchHistory = async () => {
    if (!user) return;
    try {
      const res = await fetch(`${API_BASE_URL}/scan/history`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Cybreon Security Platform - Complete Scan History", 14, 15);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 22);
    
    const tableData = history.map(scan => [
      scan.target,
      scan.type,
      scan.riskLevel,
      scan.score.toString(),
      new Date(scan.createdAt).toLocaleString()
    ]);

    autoTable(doc, {
      startY: 30,
      head: [['Target Identifier', 'Module', 'Risk Vector', 'Risk Score', 'Timestamp']],
      body: tableData,
    });
    
    doc.save("cybreon-full-history.pdf");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(239,68,68,0.1)] flex items-center justify-center border border-red-500 glow-danger">
          <ShieldAlert className="w-6 h-6 text-red-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Scan History Archives</h1>
          <p className="text-sm text-gray-400">Complete immutable ledger of all system security scans</p>
        </div>
      </div>

      <CyberCard title="Complete Log Ledger" glowColor="primary" className="min-h-[500px]">
        <div className="flex justify-end mb-4 mt-2">
          <button onClick={exportPDF} disabled={history.length === 0} className="flex items-center gap-2 px-4 py-2 text-xs text-[var(--primary)] border border-[var(--primary)]/30 rounded hover:bg-[var(--primary)]/10 transition-colors disabled:opacity-50">
            <Download className="w-4 h-4" /> Export Complete Ledger
          </button>
        </div>

        <div className="overflow-x-auto w-full">
          {loading ? (
            <div className="flex justify-center py-20 animate-pulse text-[var(--primary)] text-xs font-mono uppercase tracking-[0.3em]">Querying Archive...</div>
          ) : history.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500 text-sm font-mono uppercase tracking-widest">
              No historical records found.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-color)] text-gray-500 text-[10px] uppercase font-bold tracking-widest">
                  <th className="pb-4 px-4">Target Identifier</th>
                  <th className="pb-4 px-4">Module</th>
                  <th className="pb-4 px-4">Risk Vector</th>
                  <th className="pb-4 px-4">Score</th>
                  <th className="pb-4 px-4 text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {history.map((scan) => (
                  <tr key={scan._id} className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.05)] transition-colors">
                    <td className="py-4 px-4 font-mono text-sm text-gray-200 break-all max-w-[200px]">{scan.target}</td>
                    <td className="py-4 px-4">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest bg-white/5 px-2 py-1 rounded">{scan.type}</span>
                    </td>
                    <td className="py-4 px-4">
                       <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                          scan.riskLevel === 'Low' ? 'text-green-500 bg-green-500/10' : 
                          scan.riskLevel === 'Medium' ? 'text-yellow-500 bg-yellow-500/10' : 
                          'text-red-500 bg-red-500/10'
                        }`}>
                          {scan.riskLevel}
                        </span>
                    </td>
                    <td className="py-4 px-4 text-sm font-mono text-gray-300">{scan.score}</td>
                    <td className="py-4 px-4 text-right text-xs text-gray-500 font-mono">
                      {new Date(scan.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </CyberCard>
    </motion.div>
  );
}
