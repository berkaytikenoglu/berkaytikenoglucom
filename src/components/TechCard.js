import React from "react";
import { Zap } from "lucide-react";

export default function TechCard({ icon, title, list }) {
  return (
    <div className="glass-hover glass p-8 rounded-3xl border border-white/5 group transition-all duration-500 hover:border-blue-500/30">
      <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center mb-8 text-blue-500 group-hover:glow-blue transition-all duration-500">
        {React.cloneElement(icon, { size: 32 })}
      </div>
      <h3 className="text-2xl font-black mb-6 uppercase tracking-tight">{title}</h3>
      <div className="space-y-3">
        {list.map((item) => (
          <div key={item} className="flex items-center gap-3 text-white/50 group-hover:text-white/80 transition-colors">
            <Zap className="w-4 h-4 text-blue-500/50" />
            <span className="font-bold text-sm tracking-wide">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
