"use client";

import React, { useState } from "react";
import { Smartphone, ShieldCheck, AlertTriangle, Download } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";
import CyberUpload from "@/components/CyberUpload";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ApkScanner() {
  const [result, setResult] = useState<any>(null);

  const exportPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.text("Cybreon Security Platform - APK Threat Report", 14, 15);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Target Hash: ${result.details.hash}`, 14, 22);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
    
    doc.text(`Threat Confidence: ${result.score}%`, 14, 40);
    doc.text(`Risk Level: ${result.riskLevel}`, 14, 46);
    doc.text(`AI Classification: ${result.details.classification}`, 14, 52);
    doc.text(`Recommendation: ${result.details.recommendation}`, 14, 58);

    autoTable(doc, {
      startY: 70,
      head: [['Attribute', 'Value']],
      body: [
        ['File Hash (SHA256)', result.details.hash],
        ['File Size', `${(result.details.size / 1024 / 1024).toFixed(2)} MB`]
      ],
    });
    
    doc.save(`cybreon-apk-report.pdf`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(255,0,127,0.1)] flex items-center justify-center border border-[var(--secondary)] glow-secondary">
          <Smartphone className="w-6 h-6 text-[var(--secondary)]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">APK Malware Analysis</h1>
          <p className="text-sm text-gray-400">Static AI-based android malware detection</p>
        </div>
      </div>

      {!result ? (
        <CyberCard title="Upload Package" glowColor="secondary">
          <CyberUpload 
            type="APK" 
            title="Upload Android Package (.apk)" 
            description="Drag and drop an APK file here to initialize the AI signature analysis protocol."
            accept=".apk"
            onScanComplete={(data) => setResult(data)}
          />
        </CyberCard>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <CyberCard title="AI Threat Analysis" glowColor={result.score > 50 ? "danger" : "secondary"}>
            <div className="flex justify-end mb-2">
               <button onClick={exportPDF} className="flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--secondary)] border border-[var(--secondary)]/30 rounded hover:bg-[var(--secondary)]/10 transition-colors">
                  <Download className="w-4 h-4" /> Download PDF Report
               </button>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              
              <div className="md:col-span-1 border border-[var(--border-color)] bg-black/40 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                <div className={`text-5xl font-black mb-2 ${
                  result.score > 50 ? 'text-red-500 glow-text-danger' : 
                  'text-[var(--secondary)] glow-text-secondary'
                }`}>
                  {result.score}%
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Threat Confidence</div>
                
                {result.score > 50 ? <AlertTriangle className="w-12 h-12 text-red-500" /> : <ShieldCheck className="w-12 h-12 text-[var(--secondary)]" />}
                <div className="mt-2 text-sm font-bold uppercase tracking-widest text-white">
                  Risk Level: {result.riskLevel}
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">Extracted Metadata</h3>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">Target Hash (SHA256)</span>
                    <span className="text-gray-300 font-mono text-[10px] break-all max-w-[200px] text-right">{result.details.hash}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">Package Size</span>
                    <span className="text-gray-300 font-mono text-sm">{(result.details.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                </div>

                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">AI Classification</h3>
                  <p className="text-gray-300 font-mono text-sm mb-2">{result.details.classification}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">System Recommendation:</p>
                  <p className={`text-sm font-mono mt-1 ${result.score > 50 ? 'text-red-400' : 'text-green-400'}`}>
                    {result.details.recommendation}
                  </p>
                </div>
                
                <div className="flex justify-end pt-2">
                   <button onClick={() => setResult(null)} className="text-xs text-[var(--secondary)] hover:text-white transition-colors uppercase tracking-widest font-bold">
                     ← Scan Another File
                   </button>
                </div>
              </div>
            </div>
          </CyberCard>
        </motion.div>
      )}
    </motion.div>
  );
}
