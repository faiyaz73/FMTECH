
"use client";

import { useEffect, useState } from "react";

export default function Loading() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return 90;
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[99999] bg-[#0B0D10] flex items-center justify-center overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[350px] h-[350px] bg-[#ED7908]/10 blur-[120px] rounded-full" />

      <div className="relative z-10 w-full max-w-sm px-6 text-center">

        {/* Logo */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-wider text-white">
            FM<span className="text-[#ED7908]">TECH</span>
          </h1>
          <p className="text-white/40 text-xs tracking-[5px] mt-2">
            DIGITAL SOLUTIONS
          </p>
        </div>

        {/* Loader */}
        <div className="relative w-20 h-20 mx-auto mb-8">

          <div className="absolute inset-0 rounded-full border-[3px] border-white/10" />

          <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#ED7908] border-r-[#ED7908] animate-spin" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-[#ED7908] shadow-[0_0_20px_#ED7908]" />
          </div>

        </div>

        {/* Loading Text */}
        <h2 className="text-white text-lg font-semibold mb-2">
          Building Something Great
        </h2>

        <p className="text-white/40 text-sm mb-7">
          Please wait while we prepare your experience...
        </p>

        {/* Progress Bar */}
        <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#ED7908] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between mt-3 text-xs text-white/40">
          <span>Loading...</span>
          <span>{progress}%</span>
        </div>

      </div>
    </div>
  );
}
