import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import Header from "./Header";
import BottomNav from "./BottomNav";
import MenuCard from "./MenuCard";
import { categories, menuItems } from "../data/menuData";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Filter items based on selected category
  const filteredItems = selectedCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 pb-32">
      <Header />

      {/* DYNAMIC CATEGORIES SECTION */}
      <div className="mt-8">
        <div className="flex justify-between items-center px-6 mb-5 font-bold">
          <h3>Categories</h3>
          <button 
            onClick={() => setSelectedCategory("all")}
            className="text-green-600 text-sm flex items-center gap-1"
          >
            Reset
          </button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto px-6 scrollbar-hide">
          {categories.map((cat) => (
            <button 
              key={cat.id} 
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all shadow-sm whitespace-nowrap text-sm font-bold ${
                selectedCategory === cat.id 
                ? "bg-slate-900 text-white border-slate-900" 
                : "bg-white text-slate-500 border-slate-100"
              }`}
            >
              <span className={selectedCategory === cat.id ? "text-green-400" : ""}>
                {cat.icon}
              </span> 
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* DYNAMIC MENU LIST SECTION */}
      <div className="px-6 mt-10 space-y-5">
        <div className="flex items-center gap-2 mb-4">
           <h3 className="font-bold text-lg">
            {selectedCategory === "all" ? "Popular Dishes" : `${selectedCategory} Specials`}
           </h3>
           <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-0.5 rounded-full">
            {filteredItems.length} Items
           </span>
        </div>
        
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))
        ) : (
          <div className="py-20 text-center text-slate-400">
            <p>No items found in this category.</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;