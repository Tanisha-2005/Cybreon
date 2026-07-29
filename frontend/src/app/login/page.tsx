"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, User, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/lib/constants";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      login(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030014] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--primary)] rounded-full blur-[150px] opacity-10 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="w-full max-w-md p-8 rounded-2xl bg-[rgba(17,17,26,0.8)] backdrop-blur-xl border border-[var(--border-color)] shadow-2xl z-10 relative"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[rgba(0,255,204,0.1)] flex items-center justify-center mb-4 border border-[var(--primary)] glow-primary">
            <ShieldCheck className="w-8 h-8 text-[var(--primary)]" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-widest uppercase">
            CYBRE<span className="text-[var(--primary)] glow-text-primary">ON</span>
          </h1>
          <p className="text-sm text-gray-500 tracking-widest mt-2 uppercase">Secure Access Terminal</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm flex items-center gap-2 mb-6">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <div className="relative group">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[var(--primary)] transition-colors" />
              <input
                type="text"
                placeholder="Username or Email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] rounded-lg py-3 pl-11 pr-4 text-gray-200 focus:outline-none focus:border-[var(--primary)] focus:ring-[var(--primary)] focus:bg-[rgba(0,255,204,0.05)] transition-all"
              />
            </div>
          </div>
          
          <div>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[var(--primary)] transition-colors" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] rounded-lg py-3 pl-11 pr-4 text-gray-200 focus:outline-none focus:border-[var(--primary)] focus:ring-[var(--primary)] focus:bg-[rgba(0,255,204,0.05)] transition-all"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="w-full bg-gradient-to-r from-[var(--primary)] to-[#00b38f] text-black font-bold uppercase tracking-widest py-3 rounded-lg hover:shadow-[0_0_20px_rgba(0,255,204,0.4)] transition-all disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Initialize Session"}
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            No active clearance?{" "}
            <Link href="/register" className="text-[var(--primary)] hover:underline glow-text-primary">
              Request Access
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
