"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { API_BASE_URL } from "@/lib/constants";
import { ShieldAlert, Trash2, Users } from "lucide-react";
import { motion } from "framer-motion";
import CyberCard from "@/components/CyberCard";

export default function AdminPage() {
  const { user } = useAuth();
  const [usersList, setUsersList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, [user]);

  const fetchUsers = async () => {
    if (!user || user.role !== "admin") return;
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUsersList(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to terminate this clearance?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      if (res.ok) {
        setUsersList(usersList.filter((u) => u._id !== id));
      } else {
        alert("Cannot delete admin user.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <ShieldAlert className="w-16 h-16 text-red-500 mb-4 animate-pulse" />
        <h1 className="text-3xl font-bold text-white uppercase tracking-widest">Access Denied</h1>
        <p className="text-gray-500 mt-2">Level 5 Clearance Required.</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end gap-3 mb-8">
        <div className="w-12 h-12 rounded-lg bg-[rgba(255,0,127,0.1)] flex items-center justify-center border border-[var(--secondary)] glow-secondary">
          <Users className="w-6 h-6 text-[var(--secondary)]" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Control Panel</h1>
          <p className="text-sm text-gray-400">Global Operator Management</p>
        </div>
      </div>

      <CyberCard title="Registered Operators" glowColor="secondary">
        {loading ? (
          <div className="py-20 text-center text-sm font-mono text-[var(--secondary)] animate-pulse tracking-widest">Retrieving Database...</div>
        ) : (
          <div className="overflow-x-auto w-full mt-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-color)] text-gray-500 text-[10px] uppercase font-bold tracking-widest">
                  <th className="pb-4 px-4">Operator ID</th>
                  <th className="pb-4 px-4">Clearance Level</th>
                  <th className="pb-4 px-4">Registered On</th>
                  <th className="pb-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((u) => (
                  <tr key={u._id} className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="py-4 px-4">
                      <div className="text-sm font-medium text-gray-200">{u.username}</div>
                      <div className="text-[10px] text-gray-500 font-mono">{u.email}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                        u.role === 'admin' ? 'text-red-400 bg-red-500/10' : 'text-blue-400 bg-blue-500/10'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-gray-400 font-mono">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button 
                        onClick={() => handleDelete(u._id)}
                        disabled={u.role === 'admin'}
                        className="p-2 rounded hover:bg-red-500/20 text-gray-500 hover:text-red-400 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                        title="Terminate Clearance"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CyberCard>
    </motion.div>
  );
}
