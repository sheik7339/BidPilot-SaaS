"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Building2, Calculator, Database, FileOutput, FileSearch, 
  FileText, HardHat, Layers, LayoutDashboard, LogOut, 
  Plus, Settings, Sliders, TrendingUp, Upload, Users, Zap 
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [userName, setUserName] = useState("Estimator");
  const router = useRouter();

  useEffect(() => {
    // Attempt to parse user info from localStorage if present
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        if (u.name) setUserName(u.name);
      } catch (e) {}
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    // In a real app we would clear the HTTP cookie here
    router.push("/sign-in");
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-white flex selection:bg-brand-orange/30 overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#0a0d14] border-r border-white/5 flex flex-col justify-between p-6 shrink-0 relative z-10">
        <div className="space-y-8">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-orange to-orange-600 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.4)]">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500 uppercase">BidPilot AI</span>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-3">Main Menu</div>
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-orange/10 text-brand-orange border border-brand-orange/20 text-sm font-semibold transition-all">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
            {[
              { icon: FileSearch, label: "Live Takeoffs" },
              { icon: Calculator, label: "AI Estimates" },
              { icon: FileText, label: "RFI Hub" },
              { icon: FileOutput, label: "Proposal Suite" },
              { icon: Database, label: "Project Vault" },
            ].map((item, i) => (
              <button key={i} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.03] text-sm font-semibold transition-all text-left">
                <item.icon className="w-4 h-4" /> {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-t border-white/5 pt-4">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.03] text-sm font-semibold transition-all text-left">
              <Settings className="w-4 h-4" /> Settings
            </button>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/5 text-sm font-semibold transition-all text-left">
              <LogOut className="w-4 h-4" /> Log Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen relative z-10 overflow-y-auto">
        
        {/* Header */}
        <header className="h-20 bg-[#0a0d14]/50 backdrop-blur-md border-b border-white/5 px-10 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-xl font-bold text-white">Welcome, {userName}!</h1>
            <p className="text-xs text-slate-500 mt-0.5">Manage and automate your active preconstruction bids.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-orange to-orange-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:-translate-y-0.5 shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all">
              <Plus className="w-4 h-4" /> New Project
            </button>
            <div className="w-10 h-10 rounded-full bg-brand-orange/20 border border-brand-orange/30 flex items-center justify-center font-black text-brand-orange">
              {userName[0].toUpperCase()}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-10 space-y-10 max-w-7xl w-full mx-auto">
          
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Active Bids", val: "12", desc: "4 closing this week", icon: Building2, color: "text-brand-orange", bg: "bg-brand-orange/10", border: "border-brand-orange/20" },
              { label: "Takeoffs Completed", val: "84", desc: "+18% from last month", icon: FileSearch, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-500/20" },
              { label: "Active RFIs", val: "7", desc: "3 awaiting responses", icon: FileText, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-500/20" },
              { label: "Estimate Accuracy", val: "99.8%", desc: "Verified via historical data", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-500/20" },
            ].map((stat, i) => (
              <div key={i} className={`bg-[#0d121c]/60 border ${stat.border} rounded-2.5xl p-6 relative overflow-hidden group hover:bg-[#0d121c] transition-colors`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
                  <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-3xl font-black text-white mb-1">{stat.val}</div>
                <div className="text-[10px] text-slate-400 font-medium">{stat.desc}</div>
              </div>
            ))}
          </div>

          {/* Core Upload Zone */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-orange-600 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition duration-700" />
            <div className="relative bg-[#0d121c]/60 border border-white/5 hover:border-white/10 rounded-[2rem] p-12 text-center overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-blueprint opacity-[0.03] pointer-events-none" />
              <div className="max-w-xl mx-auto space-y-6 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center mx-auto shadow-inner">
                  <Upload className="w-8 h-8 text-brand-orange" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Upload Construction Plans</h3>
                  <p className="text-slate-400 text-sm font-light mt-2">
                    Drag and drop your PDF plans, specification lists, or CSI manuals here.<br/>
                    BidPilot AI will automatically generate complete takeoffs and proposal narratives.
                  </p>
                </div>
                <button className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-orange to-orange-600 text-white text-xs font-bold uppercase tracking-wider hover:-translate-y-0.5 shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all">
                  Browse Files
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>

    </div>
  );
}
