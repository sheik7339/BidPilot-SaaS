"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { 
  FileSearch, Activity, FileText, CheckCircle2, 
  ChevronRight, AlertTriangle, Building2, HardHat,
  Calculator, Zap, Layers, Play, Check, XCircle,
  Upload, Settings, BarChart3, Database, FileOutput, ShieldAlert, Users
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // Generate particles only on the client to avoid hydration mismatch
    const newParticles = [...Array(15)].map((_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 5 + 5,
      moveY: Math.random() * -200,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0d14] relative overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col justify-center pt-32 pb-16 lg:pt-36 lg:pb-12 overflow-hidden border-b border-white/5">
        {/* Cinematic Layered Background */}
        <div className="absolute inset-0 bg-[#0a0d14]" />
        {/* Grid and architectural lines */}
        <div className="absolute inset-0 bg-blueprint-large opacity-[0.03]" />
        
        {/* Soft glowing construction overlays */}
        <div className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Moving blueprint line */}
        <motion.div 
          animate={{ x: [-1000, 2000] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 left-0 w-[500px] h-[1px] bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent pointer-events-none"
        />
        <motion.div 
          animate={{ y: [-1000, 2000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute left-2/3 top-0 h-[500px] w-[1px] bg-gradient-to-b from-transparent via-brand-blue/20 to-transparent pointer-events-none"
        />
        
        {/* Floating Particles */}
        <div className="absolute inset-0 z-0">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              initial={{
                x: p.x,
                y: p.y,
                scale: p.scale,
              }}
              animate={{
                y: [null, p.y + p.moveY],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 max-w-[1400px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Hero Left: Copy (Takes 5 cols) */}
            <div className="lg:col-span-5 max-w-[600px]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full border border-brand-orange/20 bg-brand-orange/5 backdrop-blur-md"
              >
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
                </div>
                <span className="text-xs font-bold text-brand-orange tracking-widest uppercase">AI-Powered Preconstruction</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-[64px] font-bold tracking-tight mb-6 leading-[1.05] text-white"
              >
                Construction<br className="hidden md:block"/> Estimating<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-yellow">Rebuilt with AI</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed font-light"
              >
                Upload plans and generate estimates, RFIs, proposal drafts, and contractor-ready bid documentation in minutes
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col sm:flex-row items-center gap-4 mb-8"
              >
                <Link 
                  href="/sign-up" 
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-black font-semibold text-[13px] uppercase tracking-wide hover:bg-slate-200 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:-translate-y-1"
                >
                  Start Free Trial <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/demo" className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold text-[13px] uppercase tracking-wide transition-all flex items-center justify-center gap-3 hover:-translate-y-1 backdrop-blur-md">
                  <Play className="w-4 h-4" /> Watch Demo
                </Link>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-4 text-xs font-semibold text-slate-400 uppercase tracking-wide"
              >
                <div className="flex items-center gap-2 whitespace-nowrap"><CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" /> AI-Powered Analysis</div>
                <div className="flex items-center gap-2 whitespace-nowrap"><CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" /> Reduce Estimating Time</div>
                <div className="flex items-center gap-2 whitespace-nowrap"><CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" /> Improve Bid Accuracy</div>
              </motion.div>
            </div>

            {/* Hero Right: UI Mockup / Animation (Takes 7 cols) */}
            <div className="lg:col-span-7 relative h-full flex items-center justify-end">
              {/* Radial glow behind workflow cards */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 flex gap-6 items-start w-full max-w-[760px]"
              >
                {/* Floating Animation Wrapper */}
                <motion.div 
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="flex-1"
                >
                  {/* Main Workflow Panel */}
                  <div className="w-full bg-[#0a0d14]/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)] relative overflow-hidden">
                    {/* Inner subtle glow */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/10 rounded-full blur-[80px]" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-blue/10 rounded-full blur-[80px]" />
                    
                    <div className="space-y-3 relative z-10">
                      {[
                        { num: 1, text: "Uploading Construction_Plans.pdf", status: "100%", active: false },
                        { num: 2, text: "OCR Scanning", status: "Processing...", active: true },
                        { num: 3, text: "Analyzing Specifications", status: "Pending", active: false },
                        { num: 4, text: "Detecting CSI Divisions", status: "Pending", active: false },
                        { num: 5, text: "Finding Scope Gaps", status: "Pending", active: false },
                        { num: 6, text: "Generating RFIs", status: "Pending", active: false },
                        { num: 7, text: "Building Estimate Summary", status: "Pending", active: false },
                        { num: 8, text: "Creating Proposal Draft", status: "Pending", active: false },
                      ].map((step, i) => (
                        <div key={i} className={`flex items-center justify-between text-sm p-3 rounded-xl transition-all duration-300 ${step.active ? 'bg-white/5 border border-white/10 shadow-lg' : 'hover:bg-white/5'}`}>
                          <div className="flex items-center gap-4">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step.active ? 'bg-brand-orange text-white shadow-[0_0_15px_rgba(249,115,22,0.5)]' : 'border border-slate-700 text-slate-500'}`}>
                              {step.num}
                            </div>
                            <span className={`font-medium ${step.active ? 'text-white' : 'text-slate-400'}`}>{step.text}</span>
                          </div>
                          <span className={`text-[11px] font-bold tracking-wide uppercase ${step.active ? 'text-brand-orange animate-pulse' : 'text-slate-600'}`}>{step.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Floating Output Cards */}
                <div className="flex flex-col gap-4 pt-4 hidden xl:flex">
                  {[
                    { icon: FileText, title: "14", sub: "RFIs Generated", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20", delay: 0 },
                    { icon: AlertTriangle, title: "Scope Risks", sub: "Detected", color: "text-brand-orange", bg: "bg-brand-orange/10", border: "border-brand-orange/20", delay: 0.1 },
                    { icon: FileOutput, title: "Proposal Draft", sub: "Ready", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20", delay: 0.2 },
                    { icon: Calculator, title: "Estimate Summary", sub: "Complete", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20", delay: 0.3 },
                    { icon: Layers, title: "CSI Breakdown", sub: "Generated", color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20", delay: 0.4 },
                  ].map((card, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.2 + card.delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className={`bg-[#0a0d14]/90 backdrop-blur-xl border ${card.border} rounded-xl p-4 flex items-center gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.3)] w-72 hover:-translate-y-1 transition-transform`}
                    >
                      <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${card.bg}`}>
                        <card.icon className={`w-5 h-5 ${card.color}`} />
                      </div>
                      <div>
                        <div className="text-base font-bold text-white mb-0.5">{card.title}</div>
                        <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">{card.sub}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Trusted By: Animated Logo Cloud */}
          <div className="mt-24 pt-12 border-t border-white/5 relative z-20">
            <p className="text-center text-[11px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-12">
              Trusted by modern construction teams
            </p>
            
            <div className="relative overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-[#0a0d14] before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-20 after:bg-gradient-to-l after:after:from-[#0a0d14] after:to-transparent">
              <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="flex items-center gap-16 lg:gap-24 w-max px-12"
              >
                {/* Duplicate for infinite loop */}
                {[1, 2].map((group) => (
                  <div key={group} className="flex items-center gap-16 lg:gap-24 opacity-50 hover:opacity-100 transition-opacity duration-500">
                    <div className="text-2xl font-bold font-serif tracking-tighter text-white/80 hover:text-white transition-colors">Turner</div>
                    <div className="text-2xl font-black tracking-widest text-blue-500/80 hover:text-blue-500 transition-colors">SKANSKA</div>
                    <div className="text-xl font-bold flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                      <Building2 className="w-8 h-8 text-brand-orange"/> HENSEL PHELPS
                    </div>
                    <div className="text-2xl font-black text-red-600/80 hover:text-red-600 tracking-tighter transition-colors">DPR</div>
                    <div className="text-2xl font-bold font-sans tracking-wide text-white/80 hover:text-white transition-colors">McCARTHY</div>
                    <div className="text-2xl font-bold tracking-tight text-white/80 hover:text-white transition-colors italic">PCL</div>
                    <div className="text-2xl font-black text-brand-orange/80 hover:text-brand-orange transition-colors">BECHTEL</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Built For Section: Premium Feature Cards */}
      <section className="py-32 bg-[#0a0d14] relative overflow-hidden">
        {/* Cinematic Background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-orange/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/20 bg-brand-orange/5 text-brand-orange text-[10px] font-bold uppercase tracking-widest mb-4"
            >
              <Users className="w-3 h-3" /> Industry Solutions
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
            >
              Built for Modern <span className="text-gradient">Construction Teams</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 max-w-2xl mx-auto text-lg font-light leading-relaxed"
            >
              Streamline your preconstruction workflow with AI built for the unique challenges of the job site and the office.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Building2, title: "General Contractors", desc: "Win more bids with accurate estimates and clear scope detection.", detail: "Automated RFIs & Gap Analysis" },
              { icon: Calculator, title: "Estimators", desc: "Save hours on takeoffs and scope organization with AI parsing.", detail: "80% Faster Takeoffs" },
              { icon: Settings, title: "Commercial Builders", desc: "Streamline preconstruction and reduce project risks efficiently.", detail: "Portfolio-wide Insights" },
              { icon: HardHat, title: "Subcontractors", desc: "Respond faster with professional proposals that win more jobs.", detail: "Instant Bid Proposals" },
            ].map((role, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-8 rounded-2xl border border-white/5 bg-[#0d121c]/50 backdrop-blur-sm hover:bg-[#111827] hover:border-brand-orange/30 transition-all duration-500 overflow-hidden"
              >
                {/* Card Glow Effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-orange/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-brand-orange/5 rounded-full blur-[60px] group-hover:bg-brand-orange/10 transition-colors duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-brand-orange/50 group-hover:bg-brand-orange/10 transition-all duration-500">
                    <role.icon className="w-7 h-7 text-brand-orange" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-orange transition-colors duration-300">
                    {role.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {role.desc}
                  </p>
                  
                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{role.detail}</span>
                    <ChevronRight className="w-4 h-4 text-brand-orange opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Old Way vs Dashboard Preview: Cinematic High-Fidelity Section */}
      <section id="workflow" className="py-32 relative overflow-hidden bg-[#080808] border-y border-white/5">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left: Pain Points - Reimagined as "Broken Workflows" */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-xs font-bold text-brand-orange/60 uppercase tracking-[0.4em] mb-4">The Status Quo</div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-[1.1] tracking-tight">
                  Stop Losing Time on <span className="text-slate-500">Manual Work.</span>
                </h2>
                
                <div className="space-y-4 mb-10">
                  {[
                    { text: "Manual estimating workflows", delay: 0 },
                    { text: "Scope gaps and missing items", delay: 0.1 },
                    { text: "Scattered PDFs and documents", delay: 0.2 },
                    { text: "Proposal delays and rework", delay: 0.3 },
                    { text: "Bid confusion and inconsistencies", delay: 0.4 },
                  ].map((pain, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: pain.delay }}
                      className="flex items-center gap-4 group cursor-default"
                    >
                      <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                        <XCircle className="w-3.5 h-3.5 text-red-500" />
                      </div>
                      <span className="text-slate-400 group-hover:text-slate-300 transition-colors text-sm font-medium">{pain.text}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="relative p-6 rounded-2xl bg-brand-orange/5 border border-brand-orange/20 overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-brand-orange" />
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-orange/20 flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5 text-brand-orange" />
                    </div>
                    <div>
                      <p className="text-sm text-white font-semibold mb-1">Intelligent Automation</p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        BidPilot AI automates the tedious work, so your team can focus on strategy and winning more projects.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
            
            {/* Right: Premium Dashboard Mockup */}
            <div className="lg:col-span-7 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, rotateY: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8 }}
                className="relative perspective-1000"
              >
                {/* Floating UI Elements */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 z-20 bg-brand-orange p-4 rounded-2xl shadow-2xl shadow-brand-orange/20 border border-white/20 hidden xl:block"
                >
                  <div className="text-[10px] font-bold text-white uppercase tracking-widest mb-1">AI Accuracy</div>
                  <div className="text-2xl font-black text-white">99.8%</div>
                </motion.div>

                <div className="bg-[#0a0d14] border border-white/10 rounded-2xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.05)]">
                  {/* Mockup Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#000000]">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/40" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                      <div className="w-3 h-3 rounded-full bg-green-500/40" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full text-[11px] text-slate-400 border border-white/5">
                        <Search className="w-3 h-3" /> search_project_data...
                      </div>
                      <div className="w-8 h-8 rounded-full bg-brand-orange/20 border border-brand-orange/30 flex items-center justify-center">
                        <Users className="w-4 h-4 text-brand-orange" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Mockup Content */}
                  <div className="flex h-[480px]">
                    {/* Sidebar */}
                    <div className="w-56 border-r border-white/5 p-5 space-y-2 text-[12px] font-semibold text-slate-500 bg-[#000000]/50">
                      <div className="flex items-center gap-3 text-white bg-white/5 px-4 py-3 rounded-xl mb-6 border border-white/10">
                        <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                        Dashboard
                      </div>
                      {['Project Vault', 'Live Takeoffs', 'AI Estimates', 'RFI Hub', 'Proposal Suite'].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-white/5 hover:text-white transition-all cursor-pointer">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                          {item}
                        </div>
                      ))}
                    </div>
                    
                    {/* Main Dashboard Area */}
                    <div className="flex-1 p-8 bg-[#0a0d14] overflow-hidden">
                      <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-white">Project Overview</h3>
                        <div className="text-[10px] font-bold text-slate-500 uppercase bg-white/5 px-3 py-1 rounded-md border border-white/5">Last 30 Days</div>
                      </div>
                      
                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 gap-4 mb-8">
                        {[
                          { label: "Active Bids", val: "24", trend: "+12%", color: "text-emerald-400" },
                          { label: "AI Estimates", val: "156", trend: "+24%", color: "text-brand-orange" },
                        ].map((stat, i) => (
                          <div key={i} className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl relative overflow-hidden group hover:bg-white/[0.04] transition-colors">
                            <div className="text-xs text-slate-500 mb-2 font-bold uppercase tracking-wider">{stat.label}</div>
                            <div className="flex items-end gap-3">
                              <div className="text-3xl font-black text-white leading-none">{stat.val}</div>
                              <div className={`text-[10px] font-bold ${stat.color} mb-1`}>{stat.trend}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {/* Visual Data Representation (Simulated Chart) */}
                      <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 h-48 relative overflow-hidden group">
                        <div className="flex items-center justify-between mb-6">
                          <div className="text-xs font-bold text-white/50 uppercase">Bid Success Rate</div>
                          <div className="flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-orange" />
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                          </div>
                        </div>
                        <div className="flex items-end justify-between h-20 gap-2">
                          {[40, 70, 45, 90, 65, 85, 30, 60, 95, 50].map((h, i) => (
                            <motion.div 
                              key={i}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${h}%` }}
                              transition={{ duration: 1, delay: i * 0.05 }}
                              className="flex-1 bg-gradient-to-t from-brand-orange/20 to-brand-orange/80 rounded-t-sm"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Workflow Section: Cinematic Vertical Progression */}
      <section className="py-32 relative overflow-hidden bg-[#0a0d14]">
        {/* Decorative background grid */}
        <div className="absolute inset-0 bg-blueprint opacity-[0.03] pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-20">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-[10px] font-bold uppercase tracking-[0.2em] mb-6"
            >
              The Process
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white">
              AI-Powered <span className="text-brand-orange">Workflow</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              From raw blueprints to production-ready documentation in minutes, not days.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Vertical Line (Desktop) */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-orange/0 via-brand-orange/20 to-brand-orange/0 hidden md:block -translate-x-1/2" />
            
            <div className="space-y-16 relative">
              {[
                { step: "01", icon: Upload, title: "Upload Plans", desc: "Upload your architectural drawings, specs, and addendums in any format (PDF, CAD, Images).", align: "left" },
                { step: "02", icon: FileSearch, title: "OCR & AI Analysis", desc: "Our neural engine reads every detail, identifying scope, materials, and specific technical requirements.", align: "right" },
                { step: "03", icon: Layers, title: "CSI Organization", desc: "AI automatically categorizes your project data by standard CSI divisions for perfect organization.", align: "left" },
                { step: "04", icon: Calculator, title: "Generate Estimates", desc: "Instant quantity takeoffs and pricing suggestions based on historical data and current market rates.", align: "right" },
                { step: "05", icon: FileText, title: "Create Proposal", desc: "Generate professional, contractor-ready bid documentation that covers every exclusion and scope item.", align: "left" },
                { step: "06", icon: FileOutput, title: "Export & Win", desc: "Export everything to Excel, PDF, or your ERP system. Close the deal with confidence and speed.", align: "right" },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 md:gap-0 ${item.align === 'right' ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-[45%] group">
                    <div className="relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-brand-orange/30 transition-all duration-500 hover:bg-white/[0.04] overflow-hidden">
                      {/* Step Number Badge */}
                      <div className="absolute -top-2 -right-2 w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center border border-brand-orange/20 text-brand-orange font-black text-xl opacity-40 group-hover:opacity-100 transition-opacity">
                        {item.step}
                      </div>
                      
                      <div className="relative z-10">
                        <div className="md:hidden w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center mb-4">
                          <item.icon className="w-6 h-6 text-brand-orange" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-orange transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                  </div>

                  {/* Center Icon Node (Desktop) */}
                  <div className="hidden md:flex w-[10%] justify-center relative z-20">
                    <div className="w-14 h-14 rounded-2xl bg-[#0a0d14] border border-white/10 flex items-center justify-center shadow-2xl group-hover:border-brand-orange/50 transition-all duration-500 hover:scale-110">
                      <item.icon className="w-6 h-6 text-brand-orange" />
                    </div>
                  </div>

                  {/* Empty Spacer for Desktop */}
                  <div className="hidden md:block w-[45%]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid: High-Impact Capabilities */}
      <section id="features" className="py-32 bg-[#080808] border-y border-white/5 relative overflow-hidden">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white">
              Powerful Features for <span className="text-gradient">Winning Bids</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Everything you need to dominate preconstruction, powered by state-of-the-art AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: ShieldAlert, title: "AI Project Analysis", desc: "Intelligent understanding of complex plans and specs with deep context.", color: "text-brand-orange", bg: "bg-brand-orange/10" },
              { icon: FileSearch, title: "OCR Processing", desc: "Extract pinpoint accurate text from scanned, digital, and handwritten docs.", color: "text-blue-400", bg: "bg-blue-400/10" },
              { icon: Calculator, title: "Estimate Builder", desc: "Editable estimate tables with smart calculation engines and market rates.", color: "text-emerald-400", bg: "bg-emerald-400/10" },
              { icon: FileText, title: "RFI Generator", desc: "AI-generated RFIs that catch inconsistencies before they cost you money.", color: "text-purple-400", bg: "bg-purple-400/10" },
              { icon: AlertTriangle, title: "Scope Gap Detection", desc: "Identify missing items and potential project risks in seconds.", color: "text-red-400", bg: "bg-red-400/10" },
              { icon: Layers, title: "Proposal Generator", desc: "Create stunning, professional bid proposals in a fraction of the time.", color: "text-brand-orange", bg: "bg-brand-orange/10" },
              { icon: FileOutput, title: "Export System", desc: "PDF, Excel, and Schedule of Values exports ready for any platform.", color: "text-blue-400", bg: "bg-blue-400/10" },
              { icon: Database, title: "Cloud Storage", desc: "Securely store and version all your project files in our encrypted vault.", color: "text-emerald-400", bg: "bg-emerald-400/10" },
            ].map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden"
              >
                {/* Hover line */}
                <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-transparent via-brand-orange to-transparent transition-all duration-700 group-hover:w-full`} />
                
                <div className={`w-12 h-12 rounded-xl ${feat.bg} flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform duration-500`}>
                  <feat.icon className={`w-6 h-6 ${feat.color}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-orange transition-colors duration-300">{feat.title}</h3>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed font-light">{feat.desc}</p>
                
                <Link href="#" className="text-xs text-brand-orange hover:text-white flex items-center gap-2 font-bold uppercase tracking-wider transition-all">
                  Details <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section: Premium Enterprise Layout */}
      <section id="pricing" className="py-32 relative overflow-hidden bg-[#0a0d14]">
        {/* Background Atmosphere */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-brand-orange/[0.03] to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-brand-orange text-[10px] font-bold uppercase tracking-[0.3em] mb-4"
            >
              Plans & Pricing
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
              Simple, Transparent <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              Choose the perfect plan for your preconstruction team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              { 
                name: "Starter", 
                price: "79", 
                desc: "Perfect for small teams and solo estimators.",
                features: ["5 Projects", "50 AI Credits / month", "OCR Processing", "Basic Exports"],
                popular: false,
                button: "Start Free Trial",
                delay: 0
              },
              { 
                name: "Professional", 
                price: "199", 
                desc: "Ideal for growing teams with serious bid volume.",
                features: ["25 Projects", "250 AI Credits / month", "All Export Options", "Priority Support"],
                popular: true,
                button: "Get Started Now",
                delay: 0.1
              },
              { 
                name: "Enterprise", 
                price: "Custom", 
                desc: "For large companies with high-volume needs.",
                features: ["Unlimited Projects", "Custom AI Usage", "Advanced Integrations", "Dedicated Support"],
                popular: false,
                button: "Contact Sales",
                delay: 0.2
              }
            ].map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: plan.delay }}
                viewport={{ once: true }}
                className={`group relative flex flex-col p-8 rounded-[2rem] transition-all duration-500 border ${
                  plan.popular 
                    ? 'bg-[#111827]/50 border-brand-orange/40 shadow-[0_30px_100px_rgba(249,115,22,0.1)] scale-105 z-20' 
                    : 'bg-white/[0.02] border-white/5 hover:border-white/10 z-10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-orange text-white px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(249,115,22,0.5)]">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">{plan.name}</h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{plan.desc}</p>
                </div>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    {plan.price !== "Custom" && <span className="text-xl font-bold text-slate-500">$</span>}
                    <span className="text-5xl font-black text-white tracking-tighter">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-slate-500 text-xs font-medium">/mo</span>}
                  </div>
                </div>
                
                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-medium group/feat">
                      <div className="w-4 h-4 rounded-full bg-brand-orange/10 flex items-center justify-center shrink-0 group-hover/feat:bg-brand-orange/20 transition-colors">
                        <Check className="w-2.5 h-2.5 text-brand-orange" />
                      </div>
                      {feat}
                    </li>
                  ))}
                </ul>
                
                <Link
                  href={plan.name === "Enterprise" ? "/demo" : "/sign-up"}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-[0.1em] text-center transition-all duration-300 ${
                    plan.popular
                      ? 'bg-brand-orange text-white shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] hover:-translate-y-1'
                      : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1'
                  }`}
                >
                  {plan.button}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section: High-Fidelity Finishing */}
      <section className="py-24 relative overflow-hidden bg-[#0a0d14]">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="relative group">
            {/* Animated background glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-blue-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
            
            <div className="relative bg-[#0d121c] border border-white/10 rounded-[2.5rem] p-12 md:p-20 overflow-hidden shadow-2xl">
              {/* Architectural Grid Pattern */}
              <div className="absolute inset-0 bg-blueprint opacity-[0.05] pointer-events-none" />
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="max-w-2xl text-center lg:text-left">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="inline-block px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-[10px] font-bold uppercase tracking-widest mb-6"
                  >
                    Ready to Scale?
                  </motion.div>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-[1.1] tracking-tight">
                    Dominate Preconstruction with <span className="text-brand-orange">AI-Powered</span> Speed.
                  </h2>
                  <p className="text-slate-400 text-lg font-light leading-relaxed">
                    Join hundreds of forward-thinking construction teams who are winning more bids with 80% less manual effort.
                  </p>
                </div>

                <div className="flex items-center shrink-0 w-full lg:w-auto">
                  <Link 
                    href="/sign-up" 
                    className="w-full lg:w-auto px-12 py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black text-sm uppercase tracking-widest hover:shadow-[0_0_40px_rgba(249,115,22,0.6)] transition-all duration-500 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:-translate-y-1 text-center flex items-center justify-center gap-3"
                  >
                    Start Free Trial <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add extra padding to the top of footer to account for the overlapping CTA card */}
      <div className="pt-24">
        <Footer />
      </div>
    </div>
  );
}

// Quick component for the missing search icon from the top
function Search(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
