"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Key, Settings, Mail, LogOut, Bell } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, title, icon, children }: ModalProps) => (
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
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0a0a1a] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-center justify-between p-6 border-b border-[var(--border-color)] bg-white/5">
            <div className="flex items-center gap-3">
              <div className="text-[var(--primary)]">{icon}</div>
              <h2 className="text-xl font-bold text-white tracking-widest uppercase">{title}</h2>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-8 max-h-[70vh] overflow-y-auto">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export default function AccountModals({ 
    activeModal, 
    onClose 
}: { 
    activeModal: string | null, 
    onClose: () => void 
}) {
  return (
    <>
      <Modal 
        isOpen={activeModal === "Profile Settings"} 
        onClose={onClose} 
        title="Admin Profile" 
        icon={<Settings className="w-6 h-6" />}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-6 p-4 bg-white/5 rounded-xl border border-white/5">
             <div className="w-20 h-20 rounded-full bg-[var(--primary)]/20 border-2 border-[var(--primary)] flex items-center justify-center shadow-[0_0_15px_rgba(0,255,204,0.3)]">
               <span className="text-2xl font-bold text-[var(--primary)]">A99</span>
             </div>
             <div>
               <h3 className="text-lg font-bold text-white">Administrator_99</h3>
               <p className="text-sm text-gray-500 font-mono">UID: CYB-992384-ROOT</p>
               <div className="flex gap-2 mt-2">
                 <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded border border-green-500/30 font-bold uppercase">Authorized</span>
                 <span className="text-[10px] bg-[var(--primary)]/20 text-[var(--primary)] px-2 py-0.5 rounded border border-[var(--primary)]/30 font-bold uppercase">Root Access</span>
               </div>
             </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <label className="text-xs text-gray-500 uppercase tracking-widest mb-1 block">Display Name</label>
                <input type="text" defaultValue="Admin_99" className="w-full bg-black/50 border border-white/10 rounded p-2 text-gray-200 outline-none focus:border-[var(--primary)]" />
             </div>
             <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <label className="text-xs text-gray-500 uppercase tracking-widest mb-1 block">Primary Terminal</label>
                <input type="text" defaultValue="CYBREON-VCORE-7" className="w-full bg-black/50 border border-white/10 rounded p-2 text-gray-200 outline-none focus:border-[var(--primary)]" />
             </div>
          </div>

          <div className="p-4 bg-white/5 rounded-xl border border-white/5">
             <label className="text-xs text-gray-500 uppercase tracking-widest mb-1 block underline">System Signature</label>
             <p className="text-xs font-mono text-gray-400 mt-2 break-all">
               SHA512: 8b1a9953c4611296a827ab1f953c4611296a827ab1f953c4611296a827ab1f9
             </p>
          </div>
          
          <button className="w-full py-3 bg-[var(--primary)] text-black font-bold rounded-lg hover:bg-[#00e6b8] transition-all glow-primary">
            Update Profile Matrix
          </button>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "Security Keys"} 
        onClose={onClose} 
        title="Crytographic Assets" 
        icon={<ShieldCheck className="w-6 h-6" />}
      >
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
             <div className="flex items-center gap-3">
               <Key className="text-[var(--secondary)]" />
               <span className="text-sm font-medium text-gray-200">2FA: YubiKey 5C NFC</span>
             </div>
             <span className="text-[10px] text-green-400 font-bold uppercase italic">Verified</span>
          </div>

          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="text-gray-500 border-b border-white/5 pb-2">
                <th className="pb-3">KEY IDENTIFIER</th>
                <th className="pb-3 text-right">LAST USED</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-white/5">
                <td className="py-4">ed25519-sk_main_v1</td>
                <td className="py-4 text-right">Today, 10:45 AM</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-4">rsa-2048_failover_node_3</td>
                <td className="py-4 text-right">Yesterday</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 p-4 border border-[var(--secondary)]/30 bg-[var(--secondary)]/5 rounded-lg flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-[var(--secondary)] shrink-0" />
            <p className="text-xs text-gray-400">
              All administrative operations require physical hardware authentication. If hardware keys are lost, initiate a **Nuclear Reset** via physical console.
            </p>
          </div>
          
          <button className="w-full py-3 bg-transparent border border-[var(--secondary)] text-[var(--secondary)] font-bold rounded-lg hover:bg-[var(--secondary)]/10 transition-all">
            + Generate New Master Key
          </button>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "Alert Config"} 
        onClose={onClose} 
        title="Telemetry & Alerts" 
        icon={<Bell className="w-6 h-6" />}
      >
        <div className="space-y-6">
          <div className="space-y-4">
            {[
              { label: "Critical Threat Monitoring", enabled: true },
              { label: "Nmap Reconnaissance Logs", enabled: true },
              { label: "Deepfake Detection Alerts", enabled: false },
              { label: "External API Webhooks", enabled: true },
              { label: "Weekly Forensic Reports", enabled: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 px-6">
                <span className="text-sm font-medium text-gray-200">{item.label}</span>
                <div className={`w-12 h-6 rounded-full relative transition-all cursor-pointer ${item.enabled ? 'bg-[var(--primary)]' : 'bg-gray-700'}`}>
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${item.enabled ? 'left-7' : 'left-1'}`}></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 rounded-xl border border-white/5 bg-white/5">
             <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-4">Notification Method</h4>
             <div className="grid grid-cols-3 gap-3">
               <button className="py-2 px-4 rounded bg-[var(--primary)]/20 border border-[var(--primary)] text-[var(--primary)] text-[10px] font-bold">PUSHOVER</button>
               <button className="py-2 px-4 rounded bg-white/5 border border-white/10 text-gray-400 text-[10px] font-bold">TELEGRAM</button>
               <button className="py-2 px-4 rounded bg-white/5 border border-white/10 text-gray-400 text-[10px] font-bold">SMTP</button>
             </div>
          </div>

          <button className="w-full py-3 bg-[var(--primary)] text-black font-bold rounded-lg hover:bg-[#00e6b8] transition-all">
            Save Monitoring Profile
          </button>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "Support Ticket"} 
        onClose={onClose} 
        title="Secure Communications" 
        icon={<Mail className="w-6 h-6" />}
      >
        <div className="space-y-6">
          <div className="text-center p-4">
            <p className="text-sm text-gray-400 font-mono tracking-tighter">ESTABLISHING ENCRYPTED TUNNEL TO CORE SUPPORT...</p>
            <div className="flex justify-center gap-1 mt-4">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="w-1 h-3 bg-[var(--primary)]/20 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}></div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <label className="text-xs text-gray-500 uppercase tracking-widest mb-1 block">Urgency Vector</label>
              <select className="w-full bg-black/50 border border-white/10 rounded p-2 text-gray-200 outline-none">
                <option>LEVEL 1: System Stability</option>
                <option>LEVEL 2: API Disruption</option>
                <option>LEVEL 3: Security Breach Inquiry</option>
                <option>LEVEL 4: Deployment Emergency</option>
              </select>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <label className="text-xs text-gray-500 uppercase tracking-widest mb-1 block font-mono">Transmission payload</label>
                <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded p-2 text-gray-200 outline-none focus:border-[var(--primary)]" placeholder="Enter detailed technical diagnostics here..."></textarea>
            </div>
          </div>

          <button className="w-full py-3 bg-[var(--primary)] text-black font-bold rounded-lg group overflow-hidden relative">
            <span className="relative z-10">ENCRYPT & SEND PAYLOAD</span>
            <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </button>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "Terminate Session"} 
        onClose={onClose} 
        title="System Logout" 
        icon={<LogOut className="w-6 h-6 text-red-500" />}
      >
        <div className="space-y-6 text-center">
          <div className="relative py-8">
            <div className="w-24 h-24 border-4 border-red-500/20 rounded-full mx-auto flex items-center justify-center mb-6">
               <LogOut className="w-10 h-10 text-red-500 animate-pulse" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 tracking-tighter">Are you sure about terminating this session?</h3>
            <p className="text-gray-400 text-sm max-w-sm mx-auto">
              You are currently authenticated as **ROOT**. Terminating the session will flush all active telemetry caches and sign you out of all terminals.
            </p>
          </div>
          
          <div className="flex gap-4">
            <button onClick={onClose} className="flex-1 py-4 bg-white/5 border border-white/10 text-gray-400 font-bold rounded-xl hover:bg-white/10 transition-all uppercase tracking-widest text-xs">
              Cancel Operation
            </button>
            <button 
                onClick={() => {
                   onClose();
                   window.location.reload();
                }}
                className="flex-1 py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-500 transition-all uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              Terminate Session
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
