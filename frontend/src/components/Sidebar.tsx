"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ShieldAlert, 
  Network, 
  Globe, 
  Smartphone, 
  ImageIcon, 
  Video, 
  FileWarning, 
  LayoutDashboard,
  Eye,
  Users,
  LogOut,
  Layers
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  
  const menuItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Website Scanner", href: "/scan/website", icon: Globe },
    { name: "Network Security", href: "/scan/network", icon: Network },
    { name: "APK Malware", href: "/scan/apk", icon: Smartphone },
    { name: "Image Auth", href: "/scan/image", icon: ImageIcon },
    { name: "Video Auth", href: "/scan/video", icon: Video },
    { name: "File Scan", href: "/scan/file", icon: FileWarning },
    { name: "Dark Web Recon", href: "/scan/darkweb", icon: Eye },
    { name: "Scan History", href: "/scan/history", icon: ShieldAlert },
    { name: "Project Showcase", href: "/architecture", icon: Layers },
  ];

  if (user?.role === "admin") {
    menuItems.push({ name: "Admin Panel", href: "/admin", icon: Users });
  }

  const handleLogout = () => {
    if (logout) {
      logout();
    }
  };

  return (
    <aside className="w-64 glass-panel border-r border-[var(--border-color)] flex flex-col justify-between hidden md:flex transition-all duration-300">
      <div>
        <div className="p-6 border-b border-[var(--border-color)]">
          <Link href="/" className="flex items-center gap-3 group">
            <ShieldAlert className="w-8 h-8 text-[var(--primary)] group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-black text-white tracking-tight uppercase">Cybreon</h2>
          </Link>
        </div>
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                pathname === item.href
                  ? "bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-[var(--border-color)]">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-red-500/20 text-gray-300 hover:text-red-400 rounded-xl transition-colors duration-300 font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>Disconnect</span>
        </button>
      </div>
    </aside>
  );
}
