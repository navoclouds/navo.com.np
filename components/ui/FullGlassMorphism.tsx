import React from "react";

const FullGlassMorphism = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="w-full relative overflow-hidden bg-gradient-to-br from-white via-sky-50 to-blue-100">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.35),rgba(59,130,246,0)_70%)]" />
        <div className="absolute top-1/4 -right-20 w-80 h-80 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.30),rgba(14,165,233,0)_70%)]" />
        <div className="absolute -bottom-32 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.25),rgba(99,102,241,0)_70%)]" />
        <div className="absolute top-10 left-1/3 w-64 h-64 rotate-12 rounded-[3rem] bg-gradient-to-tr from-blue-400/25 via-sky-300/20 to-transparent blur-2xl" />
        <div className="absolute bottom-10 right-1/4 w-72 h-40 -rotate-12 rounded-full bg-gradient-to-r from-cyan-300/30 via-blue-300/20 to-transparent blur-2xl" />
        <div className="absolute top-1/2 left-10 w-40 h-40 rotate-45 rounded-3xl bg-gradient-to-br from-indigo-300/25 to-transparent blur-xl" />
        <div className="absolute top-8 right-1/3 w-24 h-24 rounded-full border border-blue-300/40 bg-white/30 backdrop-blur-sm" />
        <div className="absolute bottom-1/4 left-1/2 w-16 h-16 rounded-full bg-blue-400/20 blur-md" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.8),transparent_60%)]" />
      </div>
      <div className="w-full px-8 py-16 relative z-10 bg-white/50 backdrop-blur-xl border-y border-white/60 shadow-[0_8px_32px_rgba(59,130,246,0.12)]">
        {children}
      </div>
    </section>
  );
};

export default FullGlassMorphism;
