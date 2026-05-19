"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import {
  Brain, ScanLine, Calculator, ClipboardList,
  AlertTriangle, FileSignature, Download, PieChart,
  Handshake, ArrowRight, Zap, BarChart3, Shield,
  Activity, ChevronRight, Star
} from "lucide-react";

const FEATURES = [
  { icon: Brain, color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-500/20", glow: "from-orange-500/20", title: "AI Project Analysis", desc: "Parse complex construction documents and extract scope, quantities, and risk factors using LLM pipelines — in seconds.", badge: "Core AI" },
  { icon: ScanLine, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-500/20", glow: "from-blue-500/20", title: "OCR Processing", desc: "High-accuracy recognition converts scanned blueprints, PDFs, and handwritten notes into structured, actionable data.", badge: "Document AI" },
  { icon: Calculator, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-500/20", glow: "from-emerald-500/20", title: "Estimate Builder", desc: "Auto-generate detailed cost estimates with AI-calibrated unit prices, labor rates, and material costs by trade.", badge: "Estimating" },
  { icon: ClipboardList, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-500/20", glow: "from-purple-500/20", title: "RFI Generator", desc: "Identify document gaps and generate professional Requests for Information — ready to send to architects and engineers.", badge: "Compliance" },
  { icon: AlertTriangle, color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-500/20", glow: "from-yellow-500/20", title: "Scope Gap Detection", desc: "AI flags missing spec sections, ambiguous scopes, and bid risks before you submit — protecting your margin.", badge: "Risk AI" },
  { icon: FileSignature, color: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-500/20", glow: "from-pink-500/20", title: "Proposal Generator", desc: "Create polished, branded bid proposals with summaries, clarifications, exclusions, and executive narratives in minutes.", badge: "Automation" },
  { icon: Download, color: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-500/20", glow: "from-cyan-500/20", title: "Export System", desc: "Export in PDF, Excel, and CSI MasterFormat — compatible with Procore, Sage, and other construction platforms.", badge: "Integration" },
  { icon: PieChart, color: "text-orange-300", bg: "bg-orange-300/10", border: "border-orange-400/20", glow: "from-orange-400/20", title: "Bid Analytics", desc: "Track win rates, bid-to-award ratios, and competitiveness with a real-time analytics dashboard.", badge: "Intelligence" },
  { icon: Handshake, color: "text-teal-400", bg: "bg-teal-400/10", border: "border-teal-500/20", glow: "from-teal-500/20", title: "Team Collaboration", desc: "Real-time multi-user workspace with role-based access, comment threads, version history, and audit trails.", badge: "Teamwork" },
];

const STATS = [
  { value: "80×", label: "Faster Takeoffs", icon: Zap },
  { value: "97.4%", label: "AI Accuracy", icon: Shield },
  { value: "1,200+", label: "Teams Using BidPilot", icon: Handshake },
  { value: "$2.4B", label: "Bids Processed", icon: BarChart3 },
];

const TESTIMONIALS = [
  { name: "Marcus D.", role: "Chief Estimator · Turner Construction", text: "BidPilot cut our estimate time from 3 days to 4 hours. The scope gap detection alone has saved us from two costly bid errors.", stars: 5 },
  { name: "Sarah K.", role: "Preconstruction Director · Skanska", text: "The AI proposal generator produces better narratives than our manual templates. Our win rate improved 22% in the first quarter.", stars: 5 },
  { name: "James R.", role: "Owner · Vertex MEP", text: "As a specialty subcontractor, BidPilot's trade-specific takeoffs are a game changer. We bid twice as many projects now.", stars: 5 },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[#0a0d14] text-white overflow-x-hidden selection:bg-brand-orange/30">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-44 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] bg-brand-orange/10 rounded-full blur-[160px] pointer-events-none mix-blend-screen" />
        <div className="absolute inset-0 pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)", 
            backgroundSize: "4rem 4rem", 
            maskImage: "linear-gradient(to bottom, white, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, white, transparent)"
          }} 
        />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-brand-orange/20 bg-brand-orange/5 backdrop-blur-md text-brand-orange text-xs font-black uppercase tracking-[0.2em] mb-10 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
              <Zap className="w-4 h-4 fill-brand-orange/50" /> Platform Features
            </motion.div>
            
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
              className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-8">
              Every Tool Your <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Estimating Team</span> Needs
            </motion.h1>
            
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
              className="text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto mb-12 font-light">
              Nine integrated AI modules that automate your entire preconstruction workflow — from document upload to winning proposal.
            </motion.p>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/sign-up" className="px-10 py-4 rounded-2xl bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black uppercase tracking-widest text-sm shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_60px_rgba(249,115,22,0.6)] hover:-translate-y-1 transition-all duration-300">Start Free Trial</Link>
              <Link href="/demo" className="px-10 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 hover:-translate-y-1 hover:border-white/20 transition-all duration-300 flex items-center gap-3">
                <Activity className="w-4 h-4 text-brand-orange" /> Watch Demo
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <div key={i} className="bg-[#0d121c]/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center hover:border-brand-orange/30 hover:bg-white/[0.03] hover:-translate-y-1 shadow-lg transition-all duration-500 group">
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-orange/20 transition-colors">
                  <s.icon className="w-6 h-6 text-brand-orange" />
                </div>
                <div className="text-4xl font-black text-white mb-2">{s.value}</div>
                <div className="text-slate-500 text-[11px] font-bold uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="py-32 relative bg-[#0a0d14]">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-6">Full Suite</div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-6">Built for Construction.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Powered by AI.</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light">Nine integrated modules covering every stage of your preconstruction workflow.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }} viewport={{ once: true, margin: "-50px" }}
                className="group relative h-full">
                <div className={`absolute -inset-2 bg-gradient-to-br ${f.glow} to-transparent rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`} />
                <div className={`relative h-full bg-[#0d121c]/80 backdrop-blur-xl border border-white/5 group-hover:${f.border} rounded-[2rem] p-8 transition-all duration-500 hover:-translate-y-1 shadow-2xl overflow-hidden`}>
                  
                  {/* Subtle Grid inside card */}
                  <div className="absolute inset-0 pointer-events-none opacity-20" 
                    style={{ backgroundImage: "radial-gradient(circle at center, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "1rem 1rem", maskImage: "radial-gradient(circle at top left, black, transparent 70%)", WebkitMaskImage: "radial-gradient(circle at top left, black, transparent 70%)" }} 
                  />

                  <div className="absolute top-6 right-6 z-10">
                    <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">{f.badge}</span>
                  </div>
                  
                  <div className={`w-16 h-16 rounded-2xl ${f.bg} border ${f.border} flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                    <f.icon className={`w-8 h-8 ${f.color} drop-shadow-md`} />
                  </div>
                  
                  <h3 className="text-white font-bold text-2xl mb-4 relative z-10">{f.title}</h3>
                  <p className="text-slate-400 text-base leading-relaxed font-light relative z-10 mb-8">{f.desc}</p>
                  
                  <div className="mt-auto flex items-center gap-2 text-brand-orange text-xs font-black uppercase tracking-widest opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 relative z-10">
                    Explore Feature <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI SHOWCASE */}
      <section className="py-32 bg-[#0d121c] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-8 shadow-[0_0_20px_rgba(249,115,22,0.15)]">
                <Brain className="w-4 h-4" /> AI Analysis Engine
              </div>
              <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-8 leading-[1.1]">
                From Blueprint to<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Breakdown in Seconds</span>
              </h2>
              <p className="text-slate-400 text-xl leading-relaxed mb-10 font-light">
                BidPilot reads your documents the same way a senior estimator would — but 80× faster. It identifies trade scopes, flags discrepancies, and generates a structured takeoff automatically.
              </p>
              
              <div className="grid grid-cols-3 gap-8 mb-12">
                {[{ v: "80×", l: "Faster" }, { v: "97.4%", l: "Accuracy" }, { v: "40+", l: "Doc Types" }].map((st, i) => (
                  <div key={i} className="border-l border-brand-orange/30 pl-6">
                    <div className="text-4xl font-black text-white mb-2">{st.v}</div>
                    <div className="text-slate-500 text-[11px] font-bold uppercase tracking-widest">{st.l}</div>
                  </div>
                ))}
              </div>
              
              <Link href="/sign-up" className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black uppercase tracking-widest text-sm shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_60px_rgba(249,115,22,0.6)] hover:-translate-y-1 transition-all duration-300">
                Try Free <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
              <div className="relative group perspective-1000">
                <div className="absolute -inset-4 bg-gradient-to-br from-brand-orange/20 to-blue-500/20 rounded-[2.5rem] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
                
                <div className="relative bg-[#0a0d14]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl">
                  
                  {/* Processing Header */}
                  <div className="flex items-center justify-between mb-10 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-3 h-3 rounded-full bg-brand-orange" />
                        <div className="absolute inset-0 rounded-full bg-brand-orange animate-ping opacity-75" />
                      </div>
                      <span className="text-brand-orange text-xs font-black uppercase tracking-widest">AI Processing Live</span>
                    </div>
                    <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">~2.4s remaining</div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { label: "Concrete Foundations", qty: "1,240 CY", status: "complete", color: "emerald" },
                      { label: "Structural Steel", qty: "84 tons", status: "complete", color: "emerald" },
                      { label: "Mechanical Systems", qty: "12 units", status: "processing", color: "brand-orange" },
                      { label: "Electrical Rough-In", qty: "4,800 LF", status: "pending", color: "slate" },
                      { label: "Finishes & Millwork", qty: "Est. TBD", status: "pending", color: "slate" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-[#0d121c] border border-white/5 rounded-2xl hover:border-white/10 transition-colors">
                        <div>
                          <div className="text-white text-base font-bold">{item.label}</div>
                          <div className="text-slate-500 text-sm mt-1">{item.qty}</div>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          item.status === "complete" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                          : item.status === "processing" ? "bg-brand-orange/10 text-brand-orange border border-brand-orange/20 animate-pulse shadow-[0_0_15px_rgba(249,115,22,0.15)]"
                          : "bg-white/5 text-slate-500 border border-white/10"}`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Confidence Meter */}
                  <div className="mt-8 p-6 bg-[#0d121c] border border-white/5 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 blur-[40px]" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-slate-400 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                          <Brain className="w-4 h-4 text-brand-orange" /> Global Confidence
                        </span>
                        <span className="text-brand-orange font-black text-xl">97.4%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "97.4%" }} transition={{ duration: 2, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-brand-orange via-orange-400 to-amber-300 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.8)] relative">
                            <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite] [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-32 bg-[#0a0d14]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-6">Trusted by Builders</div>
            <h2 className="text-4xl md:text-5xl font-black text-white">What Teams Are Saying</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }}
                className="bg-[#0d121c]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-10 hover:border-brand-orange/30 hover:bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 shadow-xl group">
                <div className="flex gap-1.5 mb-8">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} className="w-5 h-5 text-brand-orange fill-brand-orange drop-shadow-sm group-hover:scale-110 transition-transform duration-300 delay-[${j * 50}ms]" />)}
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-10 font-light italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-2xl bg-brand-orange/20 border border-brand-orange/30 flex items-center justify-center text-brand-orange font-black text-lg shadow-inner">{t.name[0]}</div>
                  <div>
                    <div className="text-white font-bold text-base">{t.name}</div>
                    <div className="text-slate-500 text-xs mt-1 uppercase tracking-wider font-bold">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-[#0d121c] relative overflow-hidden border-t border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="relative group perspective-1000">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-orange via-orange-600 to-amber-500 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-700" />
            
            <div className="relative bg-[#0a0d14]/90 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-16 md:p-24 text-center overflow-hidden shadow-2xl">
              
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none mix-blend-screen" />
              <div className="absolute inset-0 pointer-events-none opacity-20" 
                style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "4rem 4rem" }} 
              />
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-8">Get Started Today</div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-8">Ready to Win More Bids?</h2>
                <p className="text-slate-400 text-xl mb-12 font-light">Join hundreds of construction teams using BidPilot AI to estimate faster, more accurately, and more profitably.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Link href="/sign-up" className="w-full sm:w-auto px-12 py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black uppercase tracking-widest text-sm shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_60px_rgba(249,115,22,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
                    Start Free Trial <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link href="/demo" className="w-full sm:w-auto px-12 py-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300">
                    Schedule Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
