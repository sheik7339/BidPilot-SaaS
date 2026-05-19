import Link from "next/link";
import { Globe, Mail, MessageCircle, Share2 } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#050505] pt-24 pb-12 relative overflow-hidden border-t border-white/5">
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center ml-32">
              <Logo className="w-80 h-24 brightness-110" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Accelerating preconstruction with the world's most advanced AI for builders, estimators, and contractors.
            </p>
            <div className="flex items-center gap-3">
              {[Globe, MessageCircle, Mail, Share2].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-500 hover:text-brand-orange hover:bg-brand-orange/10 transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-5 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="space-y-6">
              <h4 className="text-white text-xs font-black uppercase tracking-[0.3em]">Product</h4>
              <ul className="space-y-4">
                {["Features", "Workflow", "Solutions", "Pricing"].map((item) => (
                  <li key={item}>
                    <Link href={`#${item.toLowerCase()}`} className="text-slate-500 hover:text-brand-orange text-sm font-medium transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-white text-xs font-black uppercase tracking-[0.3em]">Company</h4>
              <ul className="space-y-4">
                {["About", "Contact", "Careers", "Security"].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase()}`} className="text-slate-500 hover:text-brand-orange text-sm font-medium transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-white text-xs font-black uppercase tracking-[0.3em]">Legal</h4>
              <ul className="space-y-4">
                {["Privacy", "Terms", "Cookies"].map((item) => (
                  <li key={item}>
                    <Link href={`/${item.toLowerCase()}`} className="text-slate-500 hover:text-brand-orange text-sm font-medium transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Simple Newsletter */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em]">Stay Updated</h4>
            <div className="space-y-3">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-4 px-4 text-sm text-white focus:outline-none focus:border-brand-orange/30 transition-all"
              />
              <button className="w-full py-3.5 rounded-xl bg-brand-orange text-white text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-600 text-xs font-bold uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} BidPilot AI. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/privacy" className="text-slate-600 hover:text-slate-400 text-xs font-bold uppercase tracking-[0.2em] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-slate-600 hover:text-slate-400 text-xs font-bold uppercase tracking-[0.2em] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
