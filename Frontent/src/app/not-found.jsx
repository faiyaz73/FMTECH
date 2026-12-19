
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Search,
  AlertCircle,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0B0D10] text-white flex items-center justify-center px-5 py-20 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-[-150px] right-[-100px] w-[400px] h-[400px] bg-[#ED7908]/10 blur-[120px] rounded-full" />

      <div className="absolute bottom-[-150px] left-[-100px] w-[400px] h-[400px] bg-[#ED7908]/10 blur-[120px] rounded-full" />

      {/* Main Content */}
      <div className="relative z-10 max-w-3xl w-full text-center">

        {/* 404 Number */}
        <div className="relative mb-5">

          <h1 className="text-[130px] sm:text-[190px] md:text-[240px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/5">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#ED7908] flex items-center justify-center shadow-[0_0_60px_rgba(237,121,8,0.35)] animate-pulse">
              <Search size={38} className="text-white" />
            </div>
          </div>

        </div>

        {/* Text */}
        <div className="space-y-4">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 text-[#ED7908] text-sm font-semibold">
            <AlertCircle size={15} />
            Error 404
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Oops! Page Not Found
          </h2>

          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            The page you're looking for might have been removed,
            had its name changed, or is temporarily unavailable.
          </p>

        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">

          <Link
            href="/"
            className="group flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#ED7908] text-white font-semibold hover:bg-[#D96800] transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_25px_rgba(237,121,8,0.2)]"
          >
            <Home size={19} />
            Back To Home
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/15 text-white hover:bg-white/5 transition-all duration-300"
          >
            <ArrowLeft size={19} />
            Go Back
          </button>

        </div>

        {/* Footer Text */}
        <div className="mt-16 pt-7 border-t border-white/10">
          <p className="text-white/40 text-sm">
            Need assistance?{" "}
            <Link
              href="/contact"
              className="text-[#ED7908] hover:text-white transition-colors"
            >
              Contact FMTECH
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}
