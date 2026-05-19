"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { HardHat, Building2, Users, Zap, CheckCircle2, ChevronRight, ArrowRight } from "lucide-react";

const SEGMENTS = [
  {
    icon: HardHat,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-500/20",
    glow: "from-orange-500/20",
    title: "General Contractors",
    desc: "Win more bids with AI-powered takeoffs and proposals that are faster and more accurate than anything your competition can produce manually.",
    benefits: ["Full project estimating", "Subcontractor bid leveling", "Value engineering AI", "Proposal generation"],
  },
  {
    icon: Building2,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-500/20",
    glow: "from-blue-500/20",
    title: "Specialty Contractors",
    desc: "Dominate your trade with specialized AI estimating for mechanical, electrical, plumbing, concrete, steel, and finishing scopes.",
    benefits: ["Trade-specific takeoffs", "Material pricing AI", "Labor productivity modeling", "RFI automation"],
  },
  {
    icon: Users,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-500/20",
    glow: "from-emerald-500/20",
    title: "Preconstruction Teams",
    desc: "Give your estimating department a senior AI analyst that never sleeps — accelerating every bid from concept to submission.",
    benefits: ["Multi-user workspaces", "Version control", "Team analytics", "Client reporting"],
  },
];

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-[#0a0d14] text-white overflow-x-hidden selection:bg-brand-orange/30">
      <Navbar />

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
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-brand-orange/20 bg-brand-orange/5 backdrop-blur-md text-brand-orange text-xs font-black uppercase tracking-[0.2em] mb-10 shadow-[0_0_30px_rgba(249,115,22,0.15)]"
          >
            <Zap className="w-4 h-4 fill-brand-orange/50" /> Industry Solutions
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1]"
          >
            Built for Every <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500 drop-shadow-sm">Construction Team</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed"
          >
            Whether you are a solo estimator or a 50-person preconstruction department, BidPilot scales seamlessly to fit your unique workflow.
          </motion.p>
        </div>
      </section>

      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {SEGMENTS.map((seg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative flex flex-col h-full"
              >
                {/* Glow behind card */}
                <div className={`absolute -inset-2 bg-gradient-to-br ${seg.glow} to-transparent rounded-[3rem] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`} />
                
                <div className={`relative flex flex-col h-full bg-[#0d121c]/80 backdrop-blur-2xl border border-white/5 group-hover:${seg.border} rounded-[2.5rem] p-10 lg:p-12 transition-all duration-500 hover:-translate-y-2 shadow-2xl`}>
                  
                  {/* Internal Grid */}
                  <div className="absolute inset-0 pointer-events-none opacity-[0.15]" 
                    style={{ backgroundImage: "radial-gradient(circle at center, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "20px 20px", maskImage: "radial-gradient(circle at top left, black, transparent 70%)" }} 
                  />

                  <div className={`w-20 h-20 rounded-[1.5rem] ${seg.bg} border ${seg.border} flex items-center justify-center mb-10 relative z-10 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                    <seg.icon className={`w-10 h-10 ${seg.color} drop-shadow-md`} />
                  </div>
                  
                  <h3 className="text-white font-black text-3xl mb-6 relative z-10">{seg.title}</h3>
                  <p className="text-slate-400 text-base leading-relaxed mb-10 font-light relative z-10">{seg.desc}</p>
                  
                  <div className="mb-12 relative z-10">
                    <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-6">Key Benefits</div>
                    <ul className="space-y-4">
                      {seg.benefits.map((b, j) => (
                        <li key={j} className="flex items-center gap-4 bg-white/[0.03] p-3.5 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-white/[0.05] transition-colors">
                          <CheckCircle2 className={`w-5 h-5 ${seg.color} shrink-0`} />
                          <span className="text-slate-300 text-sm font-medium">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto relative z-10 pt-6 border-t border-white/5">
                    <Link
                      href="/sign-up"
                      className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-black uppercase tracking-widest w-full justify-center group-hover:bg-brand-orange group-hover:border-brand-orange transition-all duration-300`}
                    >
                      Explore Solution <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden bg-[#0a0d14]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-8">
            Transform Your <br className="hidden md:block"/>
            <span className="text-brand-orange">Estimating Process</span>
          </h2>
          <p className="text-slate-400 text-xl mb-10 font-light max-w-2xl mx-auto">
            Stop losing bids to manual errors. Start scaling your preconstruction capacity today with BidPilot AI.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
             <Link
              href="/sign-up"
              className="inline-flex items-center gap-3 px-12 py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black uppercase tracking-widest text-sm shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_60px_rgba(249,115,22,0.6)] transition-all duration-300"
             >
               Start Your Free Trial <ArrowRight className="w-5 h-5" />
             </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
