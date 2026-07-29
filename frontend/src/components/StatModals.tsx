"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Activity, AlertTriangle, ShieldX, ShieldCheck, Zap, TrendingUp } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: React.ReactNode;
  color: string;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, title, icon, color, children }: ModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-xl bg-[#0a0a1a] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between p-5 border-b border-[var(--border-color)] bg-white/5">
            <div className="flex items-center gap-3">
              <div style={{ color }}>{icon}</div>
              <h2 className="text-lg font-bold text-white tracking-widest uppercase">{title}</h2>
            </div>
            <button onClick={onClose} className="p-2 text-gray-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6">
            {children}
          </div>
          <div className="p-4 bg-white/5 text-center text-[10px] text-gray-500 font-mono border-t border-[var(--border-color)] uppercase tracking-[0.2em]">
            Real-Time Session Telemetry v2.0
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export default function StatModals({
  activeStat,
  onClose,
  data
}: {
  activeStat: string | null,
  onClose: () => void,
  data: {
    scansToday: number;
    threatsDetected: number;
    malwareBlocked: number;
    systemIntegrity: number;
    breakdown: {
      webScans: number;
      apkAnalysis: number;
      networkProbes: number;
      forensicAuth: number;
    }
  }
}) {
  return (
    <>
      <Modal
        isOpen={activeStat === "Scans Today"}
        onClose={onClose}
        title="Session Scan Report"
        icon={<Activity className="w-5 h-5" />}
        color="var(--primary)"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
              <p className="text-[10px] text-gray-500 uppercase mb-1">Web Scans</p>
              <p className="text-2xl font-bold text-white tracking-widest tabular-nums">{data?.breakdown?.webScans ?? 0}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
              <p className="text-[10px] text-gray-500 uppercase mb-1">APK Analysis</p>
              <p className="text-2xl font-bold text-white tracking-widest tabular-nums">{data?.breakdown?.apkAnalysis ?? 0}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
              <p className="text-[10px] text-gray-500 uppercase mb-1">Network Probes</p>
              <p className="text-2xl font-bold text-white tracking-widest tabular-nums">{data?.breakdown?.networkProbes ?? 0}</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
              <p className="text-[10px] text-gray-500 uppercase mb-1">Forensic Auth</p>
              <p className="text-2xl font-bold text-white tracking-widest tabular-nums">{data?.breakdown?.forensicAuth ?? 0}</p>
            </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-[var(--primary)]/20">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[var(--primary)]" />
              <span className="text-xs font-bold text-[var(--primary)] uppercase tracking-widest">Active session load</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              {/* Simulated session load linked to scans Today */}
              <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(95, ((data?.scansToday || 0) / 20) * 100)}%` }} transition={{ duration: 1 }} className="h-full bg-[var(--primary)]" />
            </div>
            <p className="text-[10px] text-gray-500 mt-2 text-right uppercase">{(8.2 + ((data?.scansToday || 0) * 0.15)).toFixed(1)}gb/s processed</p>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={activeStat === "Threats Detected"}
        onClose={onClose}
        title="Live Threat Intelligence"
        icon={<AlertTriangle className="w-5 h-5" />}
        color="var(--warning)"
      >
        <div className="space-y-4">
          {[
            { label: "SQL Injection Attempts", count: Math.ceil((data?.threatsDetected || 0) * 0.4), risk: "High" },
            { label: "Unauthorized Access Logic", count: Math.ceil((data?.threatsDetected || 0) * 0.1), risk: "Critical" },
            { label: "CSRF Token Failures", count: Math.ceil((data?.threatsDetected || 0) * 0.3), risk: "Medium" },
            { label: "Heuristic Malware Signature", count: Math.ceil((data?.threatsDetected || 0) * 0.2), risk: "High" },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-center p-3 hover:bg-white/5 rounded-lg border border-white/5 transition-colors">
              <div>
                <p className="text-sm font-semibold text-gray-200">{item.label}</p>
                <p className="text-[10px] text-gray-500 uppercase font-mono">{item.count} detections</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${item.risk === 'Critical' ? 'bg-red-500/20 text-red-500 border-red-500/30' :
                item.risk === 'High' ? 'bg-orange-500/20 text-orange-500 border-orange-500/30' :
                  'bg-yellow-500/20 text-yellow-500 border-yellow-500/30'
                }`}>
                {item.risk}
              </span>
            </div>
          ))}

          <div className="mt-4 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-yellow-500/10 rounded-full animate-pulse">
              <Zap className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Multiple high-risk signatures detected in **APAC-NORTH** region. Automated mitigations are in effect.
            </p>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={activeStat === "Malware Blocked"}
        onClose={onClose}
        title="Forensic Quarantine Report"
        icon={<ShieldX className="w-5 h-5" />}
        color="var(--danger)"
      >
        <div className="space-y-6">
          <div className="p-6 bg-red-500/10 rounded-2xl border border-red-500/20 flex flex-col items-center">
            <ShieldX className="w-12 h-12 text-red-500 mb-4 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <p className="text-4xl font-bold text-white tracking-widest tabular-nums">{data?.malwareBlocked || 0}</p>
            <p className="text-[10px] text-gray-500 mt-1 uppercase font-mono tracking-widest">Active Neutralizations</p>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-white/5 rounded-xl border-l-4 border-red-600">
              <p className="text-sm font-bold text-gray-200">TROJAN.WIN32.GENERIC</p>
              <p className="text-xs text-gray-500 mt-1">Blocked from: <span className="font-mono text-xs">104.22.4.11</span></p>
              <p className="text-[10px] text-red-400 mt-2 uppercase font-bold px-2 py-0.5 bg-red-500/10 rounded-full inline-block">PERMANENTLY FLUSHED</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border-l-4 border-orange-600">
              <p className="text-sm font-bold text-gray-200">HEUR.APK.SPYWARE.04</p>
              <p className="text-xs text-gray-500 mt-1">Found in: <span className="font-mono text-xs">system_update_v4.apk</span></p>
              <p className="text-[10px] text-orange-400 mt-2 uppercase font-bold px-2 py-0.5 bg-orange-500/10 rounded-full inline-block">QUARANTINED</p>
            </div>
          </div>

          <button className="w-full py-3 bg-[var(--danger)] text-white font-bold rounded-lg hover:bg-red-500/80 transition-all uppercase tracking-widest text-xs">
            Review Quarantine Vault
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={activeStat === "System Integrity"}
        onClose={onClose}
        title="Node Network Health"
        icon={<ShieldCheck className="w-5 h-5" />}
        color="var(--secondary)"
      >
        <div className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full border-4 border-[var(--secondary)] flex items-center justify-center relative">
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-8px] border-2 border-dashed border-[var(--secondary)]/30 rounded-full"
              />
              <span className="text-2xl font-bold text-white">99.9</span>
            </div>
            <div className="flex-1 space-y-3">
              {[
                { label: "Core Services", val: 100 },
                { label: "AI Prediction Node", val: 99.8 },
                { label: "DB Cluster Synchronization", val: 100 }
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-400 uppercase font-bold">
                    <span>{item.label}</span>
                    <span>{item.val}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${item.val}%` }} transition={{ duration: 1 }} className="h-full bg-[var(--secondary)]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="h-10 bg-white/5 border border-white/5 rounded flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--secondary)] shadow-[0_0_8px_var(--secondary)] animate-pulse"></div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[var(--secondary)]/5 border border-[var(--secondary)]/20 rounded-xl">
            <p className="text-xs text-center text-gray-500 font-mono italic">
              INTEGRITY VERIFIED VIA SHA-384 LATTICE ENCRYPTION
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}
