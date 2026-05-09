import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Activity, ShieldCheck, Zap } from 'lucide-react';

export const FuturisticLoader = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl"
  >
    {/* Background Grid Accent */}
    <div className="absolute inset-0 bg-[radial-gradient(#00f2ff10_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
    
    {/* Main Animation Container */}
    <div className="relative w-72 h-72 flex items-center justify-center">
      {/* Outer Geometric Frame */}
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <motion.circle
          cx="50%"
          cy="50%"
          r="48%"
          fill="none"
          stroke="rgba(0, 242, 255, 0.1)"
          strokeWidth="1"
        />
        <motion.circle
          cx="50%"
          cy="50%"
          r="48%"
          fill="none"
          stroke="#00f2ff"
          strokeWidth="2"
          strokeDasharray="10 350"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      
      {/* Orbiting Tech Bits */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-black border border-[#00f2ff]/40 rounded-sm flex items-center justify-center">
             <div className="w-1 h-1 bg-[#00f2ff] rounded-full animate-pulse" />
          </div>
        </motion.div>
      ))}

      {/* Hexagonal Core Shield */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          animate={{ 
            scale: [1, 1.02, 1],
            opacity: [1, 0.9, 1]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="relative"
        >
          <div className="absolute inset-0 bg-[#00f2ff]/20 blur-[50px] rounded-full animate-pulse" />
          <h1 className="text-4xl font-black tracking-tighter italic relative z-10">
            PORTAL<span className="text-[#00f2ff]">VOLT</span>
          </h1>
        </motion.div>
        
        <div className="mt-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 mb-1"
          >
            <Activity size={10} className="text-[#00f2ff] animate-pulse" />
            <span className="text-[10px] font-mono text-[#00f2ff] tracking-[0.4em] uppercase font-bold">Mainframe // Committing</span>
          </motion.div>
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-[#00f2ff]/40 to-transparent" />
        </div>
      </div>

      {/* Floating Status Indicators */}
      <div className="absolute -right-24 top-1/2 -translate-y-1/2 space-y-4">
        {[
          { icon: <ShieldCheck size={12}/>, label: 'AUTH_VALID' },
          { icon: <Zap size={12}/>, label: 'PKT_SEND' },
          { icon: <Cpu size={12}/>, label: 'SYSC_SYNC' }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="flex items-center gap-2 text-[8px] font-mono text-white/40"
          >
            <div className="text-[#00f2ff]">{item.icon}</div>
            <span className="tracking-widest">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </div>

    {/* Progress Bar Area */}
    <div className="mt-12 w-64">
      <div className="flex justify-between text-[7px] font-mono text-gray-500 uppercase tracking-[0.3em] mb-2">
        <span>Transmitting Neural Signature</span>
        <motion.span
          animate={{ opacity: [0, 1] }}
          transition={{ duration: 0.1, repeat: Infinity }}
        >
          LIVE_STREAM
        </motion.span>
      </div>
      <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden relative">
        <motion.div
          initial={{ left: "-100%" }}
          animate={{ left: "100%" }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#00f2ff] to-transparent"
        />
      </div>
    </div>
  </motion.div>
);
