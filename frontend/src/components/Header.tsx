"use client";

import { Search, Bell, User, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="h-16 border-b border-[var(--border-color)] bg-[#030014]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50 w-full shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
      
      <div className="flex items-center w-96 relative group">
        <Search className="w-4 h-4 text-gray-500 absolute left-3 group-focus-within:text-[var(--primary)] transition-colors" />
        <input 
          type="text" 
          placeholder="Search reports, IP addresses, domains..."
          className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] rounded-full py-1.5 pl-10 pr-4 text-sm text-gray-300 focus:outline-none focus:border-[var(--primary)] focus:ring-[var(--primary)] focus:bg-[rgba(0,255,204,0.05)] transition-all"
        />
      </div>
      
      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative text-gray-400 hover:text-white transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute 1 top-0 right-0 w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="absolute 1 top-0 right-0 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
        </motion.button>
        
        {/* User Profile */}
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer p-1 pr-4 rounded-full border border-[var(--border-color)] bg-[rgba(255,255,255,0.02)] hover:border-[var(--primary)] hover:bg-[rgba(0,255,204,0.05)] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] p-[2px]">
              <div className="w-full h-full rounded-full bg-[#030014] flex items-center justify-center">
                <User className="w-4 h-4 text-gray-300 group-hover:text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-300 group-hover:text-white leading-tight">{user?.username || "Guest"}</span>
              <span className="text-[10px] text-[var(--primary)] uppercase tracking-wider">{user?.role || "Visitor"}</span>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={logout}
            className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

    </header>
  );
}
