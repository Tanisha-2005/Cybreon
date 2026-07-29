"use client";

import React, { useState } from "react";
import { Video, ShieldCheck, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";
import CyberUpload from "@/components/CyberUpload";

export default function VideoScanner() {
  const [result, setResult] = useState<any>(null);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(245,158,11,0.1)] flex items-center justify-center border border-[var(--warning)] glow-warning">
          <Video className="w-6 h-6 text-[var(--warning)]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Video Forensics</h1>
          <p className="text-sm text-gray-400">Deepfake detection and media integrity analysis</p>
        </div>
      </div>

      {!result ? (
        <CyberCard title="Upload Media" glowColor="warning">
          <CyberUpload 
            type="Video" 
            title="Upload Video File" 
            description="Drag and drop an MP4 or MKV file here to initialize Deepfake detection."
            accept="video/*"
            onScanComplete={(data) => setResult(data)}
          />
        </CyberCard>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <CyberCard title="Media Integrity Report" glowColor={result.score > 50 ? "danger" : "warning"}>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              
              <div className="md:col-span-1 border border-[var(--border-color)] bg-black/40 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                <div className={`text-5xl font-black mb-2 ${
                  result.score > 50 ? 'text-red-500 glow-text-danger' : 
                  'text-[var(--warning)] glow-text-warning'
                }`}>
                  {result.score}%
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Manipulation Likelihood</div>
                
                {result.score > 50 ? <AlertTriangle className="w-12 h-12 text-red-500" /> : <ShieldCheck className="w-12 h-12 text-[var(--warning)]" />}
                <div className="mt-2 text-sm font-bold uppercase tracking-widest text-white">
                  Risk Level: {result.riskLevel}
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">Media Details</h3>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">Target Hash (SHA256)</span>
                    <span className="text-gray-300 font-mono text-[10px] break-all max-w-[200px] text-right">{result.details.hash}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">File Size</span>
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
                   <button onClick={() => setResult(null)} className="text-xs text-[var(--warning)] hover:text-white transition-colors uppercase tracking-widest font-bold">
                     ← Scan Another Video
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
