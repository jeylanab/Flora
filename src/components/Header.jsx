import React from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  Bell, 
  Zap, 
  Sunrise, 
  Sun, 
  Moon, 
  Circle,
  Sparkles,
  Flame,
  Clock
} from "lucide-react";

const Header = () => {
  // Logic for Dynamic Icons and Greetings
  const getTimeData = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { 
      label: "Good Morning", 
      icon: <Sunrise size={20} className="text-amber-500" /> 
    };
    if (hour < 17) return { 
      label: "Good Afternoon", 
      icon: <Sun size={20} className="text-orange-500" /> 
    };
    return { 
      label: "Good Evening", 
      icon: <Moon size={20} className="text-indigo-400" /> 
    };
  };

  const { label, icon } = getTimeData();

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-2xl px-6 py-4 border-b border-slate-100/50"
    >
      {/* 1. BRAND TOP BAR */}
      <div className="flex justify-between items-center mb-5">
        <motion.div 
          initial={{ x: -20 }}
          animate={{ x: 0 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-2 mb-1">
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 bg-green-500 rounded-full"
            />
            <span className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase">
              Flora Bistro
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black tracking-tighter text-slate-900 uppercase">
              {label}
            </h1>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              {icon}
            </motion.div>
          </div>
        </motion.div>

        {/* NOTIFICATION HUB */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 relative"
        >
          <Bell size={20} strokeWidth={2} />
          <span className="w-2 h-2 rounded-full border-2 border-white" />
        </motion.button>
      </div>

      {/* 2. INTERACTIVE SEARCH BAR */}
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors">
          <Search size={18} strokeWidth={3} />
        </div>
        
        <input 
          type="text"
          placeholder="Search menu..."
          className="w-full bg-slate-50/50 border-2 border-transparent rounded-[1.25rem] py-3.5 pl-12 pr-4 text-sm font-bold text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-green-500/10 focus:ring-4 focus:ring-green-500/5 transition-all outline-none"
        />

        {/* QUICK STATUS INDICATOR */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
           <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-100 shadow-sm">
              <Clock size={12} className="text-green-500" />
              <span className="text-[9px] font-black text-slate-900 uppercase">15-20 Min</span>
           </div>
        </div>
      </div>

    </motion.header>
  );
};

export default Header;