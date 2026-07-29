"use client";

import React, { useState } from "react";
import { ImageIcon, ShieldCheck, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";
import CyberUpload from "@/components/CyberUpload";

export default function ImageScanner() {
  const [result, setResult] = useState<any>(null);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(0,255,204,0.1)] flex items-center justify-center border border-[var(--primary)] glow-primary">
          <ImageIcon className="w-6 h-6 text-[var(--primary)]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Image Forensics</h1>
          <p className="text-sm text-gray-400">Detect steganography and malicious EXIF payloads</p>
        </div>
      </div>

      {!result ? (
        <CyberCard title="Upload Image" glowColor="primary">
          <CyberUpload 
            type="Image" 
            title="Upload Image File" 
            description="Drag and drop an image file (PNG, JPG, etc.) here to initialize forensic analysis."
            accept="image/*"
            onScanComplete={(data) => setResult(data)}
          />
        </CyberCard>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <CyberCard title="Forensic Analysis Report" glowColor={result.score > 50 ? "danger" : "primary"}>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              
              <div className="md:col-span-1 border border-[var(--border-color)] bg-black/40 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                <div className={`text-5xl font-black mb-2 ${
                  result.score > 50 ? 'text-red-500 glow-text-danger' : 
                  'text-[var(--primary)] glow-text-primary'
                }`}>
                  {result.score}%
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">Anomaly Confidence</div>
                
                {result.score > 50 ? <AlertTriangle className="w-12 h-12 text-red-500" /> : <ShieldCheck className="w-12 h-12 text-[var(--primary)]" />}
                <div className="mt-2 text-sm font-bold uppercase tracking-widest text-white">
                  Risk Level: {result.riskLevel}
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">Image Fingerprint</h3>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">Target Hash (SHA256)</span>
                    <span className="text-gray-300 font-mono text-[10px] break-all max-w-[200px] text-right">{result.details.hash}</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500 text-xs font-mono">File Size</span>
                    <span className="text-gray-300 font-mono text-sm">{(result.details.size / 1024).toFixed(2)} KB</span>
                  </div>
                </div>

                {result.details.exif && (
                  <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                    <h3 className="text-sm font-bold text-[var(--primary)] uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">EXIF Steganography Data</h3>
                    {result.details.exif.make && (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-gray-500 text-xs font-mono">Camera Make</span>
                        <span className="text-gray-300 font-mono text-sm">{result.details.exif.make}</span>
                      </div>
                    )}
                    {result.details.exif.model && (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-gray-500 text-xs font-mono">Camera Model</span>
                        <span className="text-gray-300 font-mono text-sm">{result.details.exif.model}</span>
                      </div>
                    )}
                    {result.details.exif.software && (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-gray-500 text-xs font-mono">Software</span>
                        <span className="text-gray-300 font-mono text-sm">{result.details.exif.software}</span>
                      </div>
                    )}
                    {result.details.exif.latitude && (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-gray-500 text-xs font-mono">GPS Coordinates</span>
                        <span className="text-blue-400 font-mono text-[10px]">{result.details.exif.latitude}, {result.details.exif.longitude}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="p-4 border border-[var(--border-color)] bg-white/5 rounded-xl">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2 border-b border-[var(--border-color)] pb-2">AI Classification</h3>
                  <p className="text-gray-300 font-mono text-sm mb-2">{result.details.classification}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">System Recommendation:</p>
                  <p className={`text-sm font-mono mt-1 ${result.score > 50 ? 'text-red-400' : 'text-green-400'}`}>
                    {result.details.recommendation}
                  </p>
                </div>
                
                <div className="flex justify-end pt-2">
                   <button onClick={() => setResult(null)} className="text-xs text-[var(--primary)] hover:text-white transition-colors uppercase tracking-widest font-bold">
                     ← Scan Another Image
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
