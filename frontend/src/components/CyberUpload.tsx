"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, File, AlertCircle, CheckCircle2 } from "lucide-react";
import { API_BASE_URL } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";

interface CyberUploadProps {
  type: "APK" | "Image" | "Video" | "File";
  title: string;
  description: string;
  onScanComplete: (result: any) => void;
  accept: string;
}

export default function CyberUpload({ type, title, description, onScanComplete, accept }: CyberUploadProps) {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleScan = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);

    try {
      const res = await fetch(`${API_BASE_URL}/scan/file`, {
        method: "POST",
        headers: { Authorization: `Bearer ${user?.token}` },
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Scan failed. Backend AI services may be offline.");
      }

      const data = await res.json();
      onScanComplete(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div 
        className="border-2 border-dashed border-[var(--border-color)] rounded-xl p-12 flex flex-col items-center justify-center bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(0,255,204,0.02)] hover:border-[var(--primary)] transition-all cursor-pointer group"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange}
          accept={accept}
        />
        
        {file ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center">
            <File className="w-16 h-16 text-[var(--primary)] mb-4" />
            <p className="text-lg font-bold text-gray-200">{file.name}</p>
            <p className="text-xs text-gray-500 font-mono mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center">
            <UploadCloud className="w-16 h-16 text-gray-600 group-hover:text-[var(--primary)] group-hover:drop-shadow-[0_0_10px_rgba(0,255,204,0.5)] transition-all mb-4" />
            <h3 className="text-xl font-bold text-gray-300 mb-2">{title}</h3>
            <p className="text-sm text-gray-500 text-center max-w-sm">{description}</p>
            <p className="text-xs text-[var(--primary)] mt-4 font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Click or Drag & Drop to initialize</p>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400">
          <AlertCircle className="w-5 h-5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {file && (
        <div className="mt-6 flex justify-end">
          <button 
            onClick={handleScan}
            disabled={loading}
            className="px-8 py-3 bg-[var(--primary)] text-black font-bold uppercase tracking-widest rounded-lg hover:shadow-[0_0_15px_rgba(0,255,204,0.5)] transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <span className="animate-pulse">Analyzing Signature...</span>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" /> Execute Security Scan
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
