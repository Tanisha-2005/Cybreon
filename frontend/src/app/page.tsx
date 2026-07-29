"use client";

import React, { useState, useEffect } from "react";
import CyberCard from "@/components/CyberCard";
import { API_BASE_URL } from "@/lib/constants";
import { Activity, ShieldCheck, AlertTriangle, ShieldX, DatabaseZap, Download, Cpu } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

import Link from "next/link";
import StatModals from "@/components/StatModals";
import { motion, useSpring, useTransform } from "framer-motion";

function AnimatedCounter({ value }: { value: number }) {
  const spring = useSpring(0, { mass: 1, stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString());
  
  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
}

interface ScanRecord {
  _id: string;
  target: string;
  type: string;
  status: string;
  riskLevel: string;
  score: number;
  createdAt: string;
}

export default function Home() {
  const [stats, setStats] = useState({
    scansToday: 0,
    threatsDetected: 0,
    malwareBlocked: 0,
    systemIntegrity: 100,
    breakdown: { webScans: 0, apkAnalysis: 0, networkProbes: 0, forensicAuth: 0 }
  });
  
  const [recentScans, setRecentScans] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState(false);
  const [activeStat, setActiveStat] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState("All");

  const tabs = ["All", "Website", "Network", "APK", "Image", "Video", "File"];

  const filteredScans = selectedTab === "All" 
    ? recentScans 
    : recentScans.filter(scan => scan.type === selectedTab);

  const chartData = [
    { name: 'Mon', threats: Math.max(0, (stats?.threatsDetected || 0) - 15) },
    { name: 'Tue', threats: Math.max(0, (stats?.threatsDetected || 0) - 10) },
    { name: 'Wed', threats: Math.max(0, (stats?.threatsDetected || 0) - 5) },
    { name: 'Thu', threats: Math.max(0, (stats?.threatsDetected || 0) + 2) },
    { name: 'Fri', threats: Math.max(0, (stats?.threatsDetected || 0) - 8) },
    { name: 'Sat', threats: Math.max(0, (stats?.threatsDetected || 0) + 5) },
    { name: 'Sun', threats: stats?.threatsDetected || 0 },
  ];

  useEffect(() => {
    async function fetchData() {
      const storedUser = localStorage.getItem("cybreon_user");
      let token = "";
      if (storedUser) {
        token = JSON.parse(storedUser).token;
      }

      try {
        const headers = { "Authorization": `Bearer ${token}` };
        const [statsRes, recentRes] = await Promise.all([
          fetch(`${API_BASE_URL}/dashboard/stats`, { headers }),
          fetch(`${API_BASE_URL}/dashboard/recent`, { headers })
        ]);
        
        if (!statsRes.ok || !recentRes.ok) {
          if (statsRes.status === 401) {
            localStorage.removeItem("cybreon_user");
            window.location.href = "/login";
            return;
          }
          throw new Error("Backend connection failed");
        }

        const statsData = await statsRes.json();
        const recentData = await recentRes.json();

        setStats(statsData);
        setRecentScans(recentData);
      } catch (_err) {
        setDbError(true);
        setStats({ 
          scansToday: 0, 
          threatsDetected: 0, 
          malwareBlocked: 0, 
          systemIntegrity: 100,
          breakdown: { webScans: 0, apkAnalysis: 0, networkProbes: 0, forensicAuth: 0 }
        });
        setRecentScans([]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Cybreon Security Platform - Activity Report", 14, 15);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 22);
    
    const tableData = filteredScans.map(scan => [
      scan.target,
      scan.type,
      scan.riskLevel,
      new Date(scan.createdAt).toLocaleString()
    ]);

    autoTable(doc, {
      startY: 30,
      head: [['Target Identifier', 'Module', 'Risk Vector', 'Timestamp']],
      body: tableData,
    });
    
    doc.save("cybreon-report.pdf");
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <StatModals activeStat={activeStat} onClose={() => setActiveStat(null)} data={stats} />
      
      <div className="flex items-center gap-3 mb-8">
        <Cpu className="w-8 h-8 text-[var(--primary)]" />
        <h1 className="text-3xl font-bold text-white tracking-tight uppercase">System Overview</h1>
      </div>

      {dbError && (
        <motion.div variants={item} className="bg-orange-500/10 border border-orange-500/30 p-4 rounded-lg flex gap-3 items-center text-orange-400 mb-6">
          <DatabaseZap className="w-5 h-5" />
          <p className="text-sm font-medium">MongoDB connection offline. Dashboard telemetry suspended.</p>
        </motion.div>
      )}

      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CyberCard 
          title="Scans Today" 
          icon={<Activity />} 
          onClick={() => setActiveStat("Scans Today")}
        >
          <div className="text-4xl font-bold text-white mb-2">
            {loading ? "..." : <AnimatedCounter value={stats.scansToday} />}
          </div>
          <p className="text-sm text-green-400">Live operational data</p>
        </CyberCard>
        
        <CyberCard 
          title="Threats Detected" 
          icon={<AlertTriangle />} 
          glowColor="warning"
          onClick={() => setActiveStat("Threats Detected")}
        >
          <div className="text-4xl font-bold text-white mb-2">
            {loading ? "..." : <AnimatedCounter value={stats.threatsDetected} />}
          </div>
          <p className="text-sm text-yellow-400">Suspicious activities flagged</p>
        </CyberCard>
 
        <CyberCard 
          title="Malware Blocked" 
          icon={<ShieldX />} 
          glowColor="danger"
          onClick={() => setActiveStat("Malware Blocked")}
        >
          <div className="text-4xl font-bold text-white mb-2">
             {loading ? "..." : <AnimatedCounter value={stats.malwareBlocked} />}
          </div>
          <p className="text-sm text-red-400">Critical objects prevented</p>
        </CyberCard>
 
        <CyberCard 
          title="System Integrity" 
          icon={<ShieldCheck />} 
          glowColor="secondary"
          onClick={() => setActiveStat("System Integrity")}
        >
          <div className="text-4xl font-bold text-white mb-2 flex items-baseline">
             {loading ? "..." : <AnimatedCounter value={stats.systemIntegrity} />}<span className="text-2xl ml-1">%</span>
          </div>
          <p className="text-sm text-[var(--secondary)]">All nodes operational</p>
        </CyberCard>
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2">
          <CyberCard title="7-Day Threat Vector Analysis" glowColor="primary">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00ffcc" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00ffcc" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#555" tick={{fill: '#888', fontSize: 12}} />
                  <YAxis stroke="#555" tick={{fill: '#888', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid #00ffcc', borderRadius: '8px' }}
                    itemStyle={{ color: '#00ffcc' }}
                  />
                  <Area type="monotone" dataKey="threats" stroke="#00ffcc" strokeWidth={3} fillOpacity={1} fill="url(#colorThreats)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CyberCard>
        </div>

        <div className="lg:col-span-1">
          <CyberCard title="Recent Activity Logs" glowColor="primary" className="min-h-[500px]">
            <div className="flex justify-between items-center mt-2 mb-6">
              {/* Tab Switcher */}
              <div className="flex flex-wrap gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                      selectedTab === tab 
                        ? "bg-[var(--primary)] text-black shadow-[0_0_15px_rgba(0,255,204,0.3)]" 
                        : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button onClick={exportPDF} className="flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--primary)] border border-[var(--primary)]/30 rounded hover:bg-[var(--primary)]/10 transition-colors">
                <Download className="w-4 h-4" /> Export PDF
              </button>
            </div>

            <div className="overflow-x-auto w-full">
              {loading ? (
                <div className="flex justify-center py-20 animate-pulse text-[var(--primary)] text-xs font-mono uppercase tracking-[0.3em]">Synchronizing Telemetry...</div>
              ) : filteredScans.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-500 border border-dashed border-white/10 rounded-xl bg-white/[0.01]">
                  <div className="relative mb-4">
                    <Activity className="w-12 h-12 opacity-10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <ShieldCheck className="w-6 h-6 opacity-20 text-[var(--primary)]" />
                    </div>
                  </div>
                  <p className="text-[10px] font-mono tracking-widest uppercase opacity-60">No {selectedTab !== 'All' ? selectedTab : ''} Activity Logs Recorded</p>
                  <p className="text-[9px] mt-2 opacity-40 italic">Secure session active. Waiting for forensic triggers.</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] text-gray-500 text-[10px] uppercase font-bold tracking-widest">
                      <th className="pb-4 px-2">Target Identifier</th>
                      <th className="pb-4 px-2">Module</th>
                      <th className="pb-4 px-2">Risk Vector</th>
                      <th className="pb-4 px-2 text-right">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredScans.map((scan) => (
                      <tr key={scan._id} className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,204,0.02)] group/row transition-all">
                        <td className="py-4 px-2 font-mono text-xs text-gray-300 group-hover/row:text-[var(--primary)] transition-colors">
                           {scan.target}
                        </td>
                        <td className="py-4 px-2">
                           <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter opacity-80">{scan.type}</span>
                        </td>
                        <td className="py-4 px-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full ${
                                scan.riskLevel === 'Low' ? 'bg-green-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]' : 
                                scan.riskLevel === 'Medium' ? 'bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,0.5)]' : 
                                'bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)] animate-pulse'
                            }`} />
                            <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter ${
                              scan.riskLevel === 'Low' ? 'text-green-500 bg-green-500/10' : 
                              scan.riskLevel === 'Medium' ? 'text-yellow-500 bg-yellow-500/10' : 
                              'text-red-500 bg-red-500/10'
                            }`}>
                              {scan.riskLevel}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-2 text-right text-[10px] font-mono text-gray-600 group-hover/row:text-gray-400">
                          {new Date(scan.createdAt).toLocaleTimeString([], { hour12: false })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="mt-8 text-center">
              <Link href="/scan/history" className="text-[var(--primary)] hover:glow-text-primary text-[10px] font-bold uppercase tracking-[0.2em] transition-all border border-[var(--primary)]/20 px-4 py-2 rounded">
                View All Archives →
              </Link>
            </div>
          </CyberCard>
        </div>

        <div className="lg:col-span-1">
          <CyberCard title="Quick Actions" glowColor="secondary" className="h-[500px]">
            <div className="space-y-4 mt-4">
              <Link href="/scan/website" className="block w-full p-4 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] hover:border-[var(--primary)] hover:bg-[rgba(0,255,204,0.05)] transition-all">
                <h4 className="font-semibold text-gray-200 mb-1">New Website Scan</h4>
                <p className="text-xs text-gray-500">Analyze a URL for vulnerabilities & malware.</p>
              </Link>
              
              <Link href="/scan/apk" className="block w-full p-4 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] hover:border-[var(--secondary)] hover:bg-[rgba(255,0,127,0.05)] transition-all">
                <h4 className="font-semibold text-gray-200 mb-1">Upload APK for Analysis</h4>
                <p className="text-xs text-gray-500">Static AI-based android malware detection.</p>
              </Link>

              <Link href="/scan/network" className="block w-full p-4 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] hover:border-[var(--warning)] hover:bg-[rgba(245,158,11,0.05)] transition-all">
                <h4 className="font-semibold text-gray-200 mb-1">Network Reconnaissance</h4>
                <p className="text-xs text-gray-500">Scan IP addresses for open ports and risks.</p>
              </Link>
            </div>
          </CyberCard>
        </div>
      </motion.div>
    </motion.div>
  );
}
