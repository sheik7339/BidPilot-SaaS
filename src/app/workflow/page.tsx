"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { Upload, Brain, BarChart3, FileText, Download, ChevronRight, Zap, CheckCircle2, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

const STEPS = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Documents",
    desc: "Drag and drop blueprints, specifications, addenda, and bid packages. BidPilot supports PDF, TIFF, DWG, and scanned documents.",
    details: ["Multi-file upload", "Auto-format detection", "Secure cloud storage", "Instant processing queue"],
    color: "from-blue-500/20 to-brand-orange/20"
  },
  {
    number: "02",
    icon: Brain,
    title: "AI Analyzes Everything",
    desc: "Our AI reads every page — extracting scopes, quantities, trade divisions, and potential risk items with 97%+ accuracy.",
    details: ["LLM-powered parsing", "CSI division mapping", "Scope gap detection", "Risk flag identification"],
    color: "from-purple-500/20 to-brand-orange/20"
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Review Your Estimate",
    desc: "Get a structured, editable estimate broken down by trade, CSI division, and cost category. Adjust any line item with AI assistance.",
    details: ["Editable line items", "AI cost suggestions", "Trade-level breakdown", "Real-time totals"],
    color: "from-brand-orange/20 to-emerald-500/20"
  },
  {
    number: "04",
    icon: FileText,
    title: "Generate Your Proposal",
    desc: "One click generates a professional, branded bid proposal with executive summary, clarifications, exclusions, and attachments.",
    details: ["Custom branding", "Auto-generated narratives", "Clarification builder", "Exclusion templates"],
    color: "from-rose-500/20 to-brand-orange/20"
  },
  {
    number: "05",
    icon: Download,
    title: "Export & Submit",
    desc: "Export in PDF, Excel, or CSI format. Integrate directly with Procore, Sage, and other construction management platforms.",
    details: ["PDF export", "Excel / CSV", "Procore integration", "Email delivery"],
    color: "from-cyan-500/20 to-brand-orange/20"
  },
];

const FloatingElement = ({ delay = 0, className, children }: { delay?: number, className?: string, children: React.ReactNode }) => (
  <motion.div
    animate={{ y: [0, -15, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function WorkflowPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="min-h-screen bg-[#0a0d14] text-white selection:bg-brand-orange/30">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        <div className="absolute top-40 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
        
        {/* CSS Grid Pattern */}
        <div 
          className="absolute inset-0 pointer-events-none" 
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
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-brand-orange/20 bg-brand-orange/5 backdrop-blur-md text-brand-orange text-xs font-black uppercase tracking-[0.2em] mb-10 shadow-[0_0_30px_rgba(249,115,22,0.15)]"
          >
            <Zap className="w-4 h-4 fill-brand-orange/50" /> Seamless Automation
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1]"
          >
            Five Steps from <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500 drop-shadow-sm">Bid to Win</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed"
          >
            BidPilot transforms a multi-day manual estimating process into an intelligent, automated workflow that takes just minutes.
          </motion.p>
        </div>
      </section>

      {/* Workflow Timeline */}
      <section className="py-24 relative" ref={containerRef}>
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          {/* Central Animated Timeline Line */}
          <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-1 bg-white/5 rounded-full hidden lg:block">
            <motion.div 
              style={{ height: lineHeight }} 
              className="w-full bg-gradient-to-b from-brand-orange via-amber-500 to-transparent rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"
            />
          </div>

          <div className="space-y-32">
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                onViewportEnter={() => setActiveStep(i)}
                className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center relative ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Node on Timeline */}
                <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 w-8 h-8 rounded-full bg-[#0a0d14] border-4 border-white/10 z-20 hidden lg:flex items-center justify-center transition-colors duration-500">
                   <div className={`w-3 h-3 rounded-full transition-all duration-500 ${activeStep >= i ? "bg-brand-orange shadow-[0_0_15px_rgba(249,115,22,1)]" : "bg-transparent"}`} />
                </div>

                {/* Content Side */}
                <div className={`flex-1 w-full ${i % 2 !== 0 ? "lg:text-right" : ""}`}>
                  <div className={`inline-flex items-center gap-3 mb-6 ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
                    <span className="text-brand-orange text-5xl md:text-7xl font-black opacity-20 tracking-tighter">{step.number}</span>
                    <h2 className="text-3xl md:text-4xl font-black text-white">{step.title}</h2>
                  </div>
                  <p className={`text-slate-400 text-lg leading-relaxed mb-8 font-light max-w-xl ${i % 2 !== 0 ? "lg:ml-auto lg:text-right" : "text-left"}`}>
                    {step.desc}
                  </p>
                  
                  <ul className={`grid grid-cols-1 sm:grid-cols-2 gap-4 text-left ${i % 2 !== 0 ? "lg:ml-auto" : ""}`}>
                    {step.details.map((d, j) => (
                      <li key={j} className={`flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl p-4 transition-all hover:border-brand-orange/30 hover:bg-white/10 ${i % 2 !== 0 ? "lg:flex-row-reverse lg:text-right" : ""}`}>
                        <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                        <span className="text-slate-200 text-sm font-medium">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Side */}
                <div className="flex-1 w-full">
                  <div className="relative group perspective-1000">
                    <div className={`absolute -inset-4 bg-gradient-to-br ${step.color} rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-50 transition-opacity duration-700`} />
                    <div className="relative bg-[#0d121c]/80 backdrop-blur-xl border border-white/10 group-hover:border-brand-orange/30 transition-all duration-500 rounded-[2rem] p-12 flex flex-col items-center justify-center min-h-[320px] overflow-hidden shadow-2xl group-hover:-translate-y-2 group-hover:shadow-brand-orange/10">
                      
                      {/* Interactive CSS Grid inside card */}
                      <div className="absolute inset-0 pointer-events-none" 
                        style={{ 
                          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)", 
                          backgroundSize: "2rem 2rem", 
                          maskImage: "radial-gradient(circle at center, black, transparent 70%)",
                          WebkitMaskImage: "radial-gradient(circle at center, black, transparent 70%)"
                        }} 
                      />
                      
                      <FloatingElement delay={i * 0.2}>
                        <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-brand-orange/10 to-transparent border border-brand-orange/20 flex items-center justify-center mb-8 shadow-inner relative group-hover:scale-110 transition-transform duration-500">
                          <step.icon className="w-12 h-12 text-brand-orange drop-shadow-md" strokeWidth={1.5} />
                          
                          {/* Pulse Effect */}
                          <div className="absolute inset-0 rounded-3xl border border-brand-orange/40 animate-ping opacity-20" />
                        </div>
                      </FloatingElement>

                      <div className="text-white font-bold text-2xl text-center z-10">{step.title}</div>
                      <div className="mt-4 flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-[11px] font-black uppercase tracking-widest z-10">
                        <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                        Phase {step.number}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Ready CTA */}
      <section className="py-32 relative overflow-hidden bg-[#0d121c] border-t border-white/5 mt-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div 
          className="absolute inset-0 pointer-events-none opacity-20" 
          style={{ 
            backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)", 
            backgroundSize: "4rem 4rem" 
          }} 
        />

        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="w-16 h-16 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center mx-auto mb-8"
          >
            <Zap className="w-8 h-8 text-brand-orange" />
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-6">
            Start Your First Bid in <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Minutes, Not Days.</span>
          </h2>
          <p className="text-slate-400 text-xl mb-12 font-light max-w-2xl mx-auto">
            Experience enterprise-grade estimating automation. No credit card required. Upload your documents and let AI do the heavy lifting.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-brand-orange to-orange-600 text-white font-black uppercase tracking-widest text-sm shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_60px_rgba(249,115,22,0.6)] transition-all duration-300"
            >
              Start Building Now <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-slate-500 text-sm font-medium">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-orange" /> No credit card required</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-orange" /> Cancel anytime</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-orange" /> Free 14-day trial</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
