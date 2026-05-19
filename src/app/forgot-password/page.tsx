"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request");
      }

      setMessage(data.message || "If this email is registered, a password reset link has been sent.");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-[#0a0d14] text-white flex flex-col selection:bg-brand-orange/30 relative">
      
      {/* Back Button */}
      <Link href="/sign-in" className="absolute top-8 left-8 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.02] hover:bg-white/10 text-slate-400 hover:text-white transition-all border border-white/5 hover:border-white/20 text-xs font-bold uppercase tracking-widest z-50">
        <ArrowLeft className="w-4 h-4" /> Back to Login
      </Link>

      <div className="flex-1 flex items-center justify-center px-6 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[420px]"
        >
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-white tracking-tight mb-2">Reset Password</h1>
            <p className="text-slate-400 text-sm font-light">Enter your email and we&apos;ll send you a link to reset your password.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold text-center">
              {error}
            </div>
          )}

          {message && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold text-center">
              {message}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleForgotPassword}>
            <div className="space-y-1.5">
              <label className="text-slate-400 text-[10px] font-bold uppercase tracking-widest ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-brand-orange transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-white/[0.02] border border-white/10 hover:border-white/20 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-orange/50 focus:bg-white/[0.04] transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-brand-orange text-white font-bold uppercase tracking-widest text-sm mt-6 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset Link"} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

        </motion.div>
      </div>
    </div>
  );
}
