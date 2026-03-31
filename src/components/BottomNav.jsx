import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  LayoutGrid, 
  Search, 
  Utensils, 
  Info,
  Languages
} from "lucide-react";

const BottomNav = () => {
  const navItems = [
    { icon: <Utensils size={22} />, path: "/", id: "explore", label: "Home" },
    { icon: <LayoutGrid size={22} />, path: "/menu", id: "cats", label: "Menu" },
    { icon: <Search size={22} />, path: "/fav", id: "fav", label: "Fav" },
    { icon: <Languages size={22} />, path: "/lang", id: "lang", label: "አማ" },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-[100]">
      <nav className="bg-slate-900/95 backdrop-blur-xl rounded-[2.5rem] p-2 flex justify-around items-center border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className="relative p-4 flex flex-col items-center justify-center group"
          >
            {({ isActive }) => (
              <>
                {/* SLIDING ACTIVE BACKGROUND */}
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-green-500/20 rounded-2xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                
                {/* ICON */}
                <span className={`relative z-10 transition-all duration-300 ${
                  isActive ? "text-green-400 scale-110" : "text-slate-500 group-hover:text-slate-300"
                }`}>
                  {item.icon}
                </span>

                {/* LABEL (Visible only when active) */}
                {isActive && (
                  <motion.span 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-1 text-[8px] font-black uppercase tracking-tighter text-green-500"
                  >
                    {item.label}
                  </motion.span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default BottomNav;