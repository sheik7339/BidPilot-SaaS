"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { Check, Zap, Star } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "79",
    desc: "Perfect for small teams and solo estimators.",
    features: ["5 Projects / month", "50 AI Credits", "OCR Processing", "Basic Exports", "Email Support"],
    popular: false,
    cta: "Start Free Trial",
  },
  {
    name: "Professional",
    price: "199",
    desc: "Ideal for growing teams with serious bid volume.",
    features: ["25 Projects / month", "250 AI Credits", "All Export Options", "Priority Support", "Team Collaboration", "Bid Analytics"],
    popular: true,
    cta: "Get Started Now",
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For large companies with high-volume needs.",
    features: ["Unlimited Projects", "Custom AI Usage", "Advanced Integrations", "Dedicated Support", "SSO / SAML", "SLA Guarantee"],
    popular: false,
    cta: "Contact Sales",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#0a0d14] text-white selection:bg-brand-orange/30 overflow-hidden">
      <Navbar />

      <section className="relative pt-44 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
        
        <div className="absolute inset-0 pointer-events-none" 
          style={{ 
            backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)", 
            backgroundSize: "4rem 4rem", 
            maskImage: "linear-gradient(to bottom, white, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, white, transparent)"
          }} 
        />

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-brand-orange/20 bg-brand-orange/5 backdrop-blur-md text-brand-orange text-xs font-black uppercase tracking-[0.2em] mb-10 shadow-[0_0_30px_rgba(249,115,22,0.15)]"
            >
              <Zap className="w-4 h-4 fill-brand-orange/50" /> Flexible Pricing
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-8"
            >
              Simple, Transparent <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">Pricing Plans</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-slate-400 text-xl font-light max-w-xl mx-auto">
              No hidden fees. No long-term contracts. Cancel anytime. Choose the plan that scales with your bid volume.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
            {PLANS.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`relative flex flex-col p-10 rounded-[2.5rem] border transition-all duration-500 h-full ${
                  plan.popular
                    ? "bg-[#0d121c]/90 backdrop-blur-2xl border-brand-orange/50 shadow-[0_0_80px_rgba(249,115,22,0.15)] lg:scale-105 z-10"
                    : "bg-white/[0.02] backdrop-blur-md border-white/10 hover:border-white/20 hover:bg-white/[0.03]"
                }`}
              >
                {plan.popular && (
                  <>
                    <div className="absolute -inset-px bg-gradient-to-b from-brand-orange/50 to-transparent rounded-[2.5rem] pointer-events-none opacity-50" />
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-orange to-amber-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-[0_0_20px_rgba(249,115,22,0.5)]">
                      <Star className="w-3 h-3 fill-white" /> Most Popular
                    </div>
                  </>
                )}
                
                <h3 className="text-2xl font-black text-white mb-4 relative z-10">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-8 font-light relative z-10">{plan.desc}</p>
                
                <div className="flex items-start gap-1 mb-10 relative z-10 border-b border-white/10 pb-10">
                  {plan.price !== "Custom" && <span className="text-2xl font-bold text-brand-orange mt-2">$</span>}
                  <span className={`text-6xl font-black ${plan.popular ? "text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-400" : "text-white"}`}>{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-slate-500 text-sm font-medium mt-auto mb-2">/month</span>}
                </div>
                
                <div className="text-white text-xs font-black uppercase tracking-widest mb-6">What&apos;s Included</div>
                <ul className="space-y-5 mb-12 flex-1 relative z-10">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-4 text-slate-200 text-sm font-medium">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${plan.popular ? "bg-brand-orange/20 text-brand-orange" : "bg-white/10 text-white"}`}>
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                
                <div className="relative z-10 mt-auto">
                  <Link
                    href={plan.name === "Enterprise" ? "/demo" : "/sign-up"}
                    className={`flex items-center justify-center w-full py-5 rounded-2xl text-sm font-black uppercase tracking-widest text-center transition-all duration-300 ${
                      plan.popular
                        ? "bg-gradient-to-r from-brand-orange to-orange-600 text-white shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:shadow-[0_0_50px_rgba(249,115,22,0.6)] hover:-translate-y-1"
                        : "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
