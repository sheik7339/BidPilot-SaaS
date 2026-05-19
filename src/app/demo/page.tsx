"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { Activity, Play, Zap, CheckCircle2, MonitorPlay } from "lucide-react";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#0a0d14] text-white selection:bg-brand-orange/30">
      <Navbar />

      <section className="relative pt-44 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        
        <div className="absolute inset-0 pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)", 
            backgroundSize: "4rem 4rem", 
            maskImage: "linear-gradient(to bottom, white, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, white, transparent)"
          }} 
        />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-brand-orange/20 bg-brand-orange/5 backdrop-blur-md text-brand-orange text-xs font-black uppercase tracking-[0.2em] mb-8 shadow-[0_0_30px_rgba(249,115,22,0.15)]"
            >
              <MonitorPlay className="w-4 h-4 fill-brand-orange/50" /> Platform Walkthrough
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-8"
            >
              See BidPilot AI{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">in Action</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-slate-400 text-xl font-light">
              Watch how top construction teams are transforming their estimating workflow with enterprise-grade AI automation.
            </motion.p>
          </div>

          {/* SaaS MacOS Style Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative group cursor-pointer perspective-1000 max-w-5xl mx-auto"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-brand-orange/30 via-blue-600/20 to-transparent rounded-[3rem] blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-700" />
            
            <div className="relative bg-[#05070a]/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              
              {/* MacOS Window Controls */}
              <div className="bg-[#0a0d14] border-b border-white/10 px-6 py-4 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <div className="mx-auto text-slate-500 text-[10px] font-black uppercase tracking-widest">bidpilot-demo.mp4</div>
              </div>
              
              {/* Video Area */}
              <div className="aspect-video flex items-center justify-center relative overflow-hidden bg-[url('/grid.svg')] bg-center bg-repeat bg-white/[0.01]">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/10 to-blue-500/10 mix-blend-screen" />
                
                {/* Play Button */}
                <div className="relative z-10 text-center">
                  <div className="w-28 h-28 rounded-full bg-brand-orange/10 border border-brand-orange/30 backdrop-blur-md flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(249,115,22,0.2)] group-hover:scale-110 group-hover:bg-brand-orange/20 transition-all duration-500">
                    <Play className="w-12 h-12 text-brand-orange ml-2 drop-shadow-lg" fill="currentColor" />
                  </div>
                  <div className="text-white font-black text-3xl mb-3 tracking-tight drop-shadow-md">Full Platform Walkthrough</div>
                  <div className="text-slate-400 text-sm font-bold uppercase tracking-widest">12 Min · 4K Quality</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Schedule CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-32 bg-[#0d121c]/80 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 blur-[100px]" />
            
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-6">Expert Consultation</div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-[1.1]">
                Prefer a <span className="text-brand-orange">Live Demo?</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-8">
                Get a personalized walkthrough with a BidPilot AI specialist — tailored exactly to your team, your trade, and your bid volume.
              </p>
              <ul className="space-y-4">
                {["30-minute focused session", "Tailored to your specific project types", "Live Q&A with an AI estimation expert", "No sales pressure"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-200 text-sm font-medium bg-white/[0.03] p-3 rounded-xl border border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col gap-6 relative z-10">
              <Link
                href="/sign-up"
                className="w-full py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black uppercase tracking-widest text-sm text-center shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:-translate-y-1 hover:shadow-[0_0_50px_rgba(249,115,22,0.5)] transition-all duration-300"
              >
                Start Free Trial Instantly
              </Link>
              
              <div className="relative flex items-center justify-center my-2">
                 <div className="w-full border-t border-white/10" />
                 <span className="absolute bg-[#0d121c] px-4 text-slate-500 text-[10px] font-bold uppercase tracking-widest">Or</span>
              </div>
              
              <button className="w-full py-5 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 hover:border-white/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
                <Activity className="w-5 h-5 text-brand-orange" />
                Schedule Live Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
