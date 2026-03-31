import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Heart, Leaf, Flame } from "lucide-react";

const MenuCard = ({ item }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group relative bg-white p-3 sm:p-4 rounded-[2.5rem] flex items-center gap-4 sm:gap-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-300"
    >
      {/* 1. IMAGE SECTION WITH BADGES */}
      <div className="relative flex-shrink-0">
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 overflow-hidden rounded-[2rem] shadow-inner bg-slate-50">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            src={item.image}
            className="w-full h-full object-cover"
            alt={item.name}
          />
          
          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Favorite Button (Floating Glass) */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => setIsFavorite(!isFavorite)}
          className={`absolute -top-1 -right-1 w-9 h-9 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg border border-white/50 transition-colors ${
            isFavorite ? "bg-rose-50 text-rose-500" : "bg-white/80 text-slate-300"
          }`}
        >
          <Heart size={16} fill={isFavorite ? "currentColor" : "none"} strokeWidth={2.5} />
        </motion.button>
      </div>

      {/* 2. CONTENT SECTION */}
      <div className="flex-grow flex flex-col justify-between py-1 min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {/* Dynamic Tags based on category (Example logic) */}
            {item.category === 'traditional' && (
              <span className="flex items-center gap-0.5 text-[8px] font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                <Flame size={10} /> Local Favorite
              </span>
            )}
            {item.category === 'breakfast' && (
              <span className="flex items-center gap-0.5 text-[8px] font-black uppercase tracking-wider text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                <Leaf size={10} /> Fresh
              </span>
            )}
          </div>

          <h4 className="font-black text-slate-900 text-base sm:text-lg leading-tight truncate group-hover:text-green-600 transition-colors">
            {item.name}
          </h4>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed font-medium">
            {item.description}
          </p>
        </div>

        {/* 3. PRICE & ACTION SECTION */}
        <div className="flex justify-between items-center mt-3">
          <div className="flex flex-col">
            <span className="text-slate-900 font-black text-lg sm:text-xl tracking-tighter">
              {item.price}
              <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">ETB</span>
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9, rotate: 90 }}
            className="relative overflow-hidden bg-slate-900 hover:bg-green-600 text-white p-3 rounded-2xl shadow-lg shadow-slate-200 hover:shadow-green-200 transition-colors duration-300 group/btn"
          >
            <Plus size={20} strokeWidth={3} />
            
            {/* Visual feedback sparkle on hover */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity" 
            />
          </motion.button>
        </div>
      </div>

      {/* Decorative background element on hover */}
      <div className="absolute -z-10 inset-0 bg-gradient-to-br from-green-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem]" />
    </motion.div>
  );
};

export default MenuCard;