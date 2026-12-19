
"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  RefreshCw,
  Home,
  ArrowLeft,
} from "lucide-react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#0B0D10] text-white flex items-center justify-center px-5 py-20 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[#ED7908]/10 blur-[130px] rounded-full" />

      <div className="absolute bottom-[-150px] right-[-100px] w-[300px] h-[300px] bg-[#ED7908]/5 blur-[100px] rounded-full" />

      <div className="relative z-10 max-w-2xl w-full text-center">

        {/* Error Icon */}
        <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">

          <div className="absolute inset-0 rounded-full border border-[#ED7908]/30 animate-ping opacity-30" />

          <div className="w-20 h-20 rounded-full bg-[#ED7908]/10 border border-[#ED7908]/30 flex items-center justify-center">
            <AlertTriangle
              size={38}
              className="text-[#ED7908]"
            />
          </div>

        </div>

        {/* Heading */}
        <p className="text-[#ED7908] text-sm font-semibold tracking-[4px] uppercase mb-4">
          Something Went Wrong
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Oops! An Unexpected
          <span className="block text-[#ED7908] mt-2">
            Error Occurred.
          </span>
        </h1>

        <p className="text-gray-400 text-base sm:text-lg leading-8 max-w-lg mx-auto mb-10">
          Something went wrong while processing your request.
          Please try again. We apologize for the inconvenience.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <button
            onClick={() => reset()}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-[#ED7908] text-black font-semibold hover:bg-[#ff8b20] transition-all duration-300 hover:-translate-y-1"
          >
            <RefreshCw size={18} />
            Try Again
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-lg border border-white/15 text-white font-semibold hover:border-[#ED7908] hover:text-[#ED7908] transition-all duration-300 hover:-translate-y-1"
          >
            <Home size={18} />
            Back to Home
          </Link>

        </div>

        {/* Footer Text */}
        <div className="mt-16 pt-7 border-t border-white/10">
          <p className="text-gray-500 text-sm">
            Need assistance?
            <Link
              href="/contact"
              className="text-[#ED7908] ml-2 hover:underline"
            >
              Contact FMTECH Support
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}
