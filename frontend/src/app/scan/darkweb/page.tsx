"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/lib/constants";
import { Search, Eye, AlertTriangle, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";

export default function DarkWebScanner() {
  const { user } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${API_BASE_URL}/scan/darkweb`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.token}`
        },
        body: JSON.stringify({ email }),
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

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(245,158,11,0.1)] flex items-center justify-center border border-[var(--warning)] glow-warning">
          <Eye className="w-6 h-6 text-[var(--warning)]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Dark Web Recon</h1>
          <p className="text-sm text-gray-400">Search for compromised credentials and leaks</p>
        </div>
      </div>

      <CyberCard title="Initialize Scan" glowColor="warning">
        <form onSubmit={handleScan} className="flex gap-4 mt-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[var(--warning)] transition-colors" />
            <input
              type="email"
              placeholder="Enter target email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] rounded-lg py-4 pl-12 pr-4 text-gray-200 focus:outline-none focus:border-[var(--warning)] focus:ring-[var(--warning)] focus:bg-[rgba(245,158,11,0.05)] transition-all"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="px-8 bg-[var(--warning)] text-black font-bold uppercase tracking-widest rounded-lg hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all disabled:opacity-50"
          >
            {loading ? "Scanning..." : "Execute"}
          </motion.button>
        </form>
      </CyberCard>

      {result && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <CyberCard title="Reconnaissance Report" glowColor={result.found ? "danger" : "primary"}>
            <div className="mt-6 flex flex-col items-center justify-center p-8 border border-[var(--border-color)] rounded-xl bg-black/20">
              {result.found ? (
                <>
                  <AlertTriangle className="w-16 h-16 text-red-500 mb-4 animate-pulse" />
                  <h2 className="text-2xl font-bold text-red-500 tracking-widest uppercase">Breach Detected</h2>
                  <p className="text-gray-400 mt-2 text-center max-w-md">Target email was found in {result.leaks.length} known dark web databases or public leaks.</p>
                  
                  <div className="w-full mt-8 space-y-4">
                    {result.leaks.map((leak: any, idx: number) => (
                      <div key={idx} className="p-4 rounded-lg border border-red-500/30 bg-red-500/5">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-bold text-red-400">{leak.Title}</h3>
                          <span className="text-xs font-mono text-gray-500">{leak.BreachDate}</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">{leak.Description}</p>
                        <div className="flex flex-wrap gap-2">
                          {leak.DataClasses.map((dc: string, i: number) => (
                            <span key={i} className="px-2 py-1 bg-red-500/20 text-red-300 text-[10px] uppercase font-bold tracking-wider rounded">{dc}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-16 h-16 text-[var(--primary)] mb-4" />
                  <h2 className="text-2xl font-bold text-[var(--primary)] tracking-widest uppercase glow-text-primary">No Leaks Found</h2>
                  <p className="text-gray-400 mt-2 text-center">The target email does not appear in any known dark web databases. It is currently secure.</p>
                </>
              )}
            </div>
          </CyberCard>
        </motion.div>
      )}
    </motion.div>
  );
}
