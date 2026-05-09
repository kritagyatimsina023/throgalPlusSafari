import React from "react";
import { Menu, Search, Globe } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-[100] flex items-center justify-between px-6 py-6 md:px-12">
      {/* Left: Brand */}
      <div className="flex items-center gap-4">
        <Menu className="w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity" />
        <span className="text-xs tracking-[0.3em] font-bold uppercase hidden md:block">
          Menu
        </span>
      </div>

      {/* Center: Logo Placeholder */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <h1 className="text-2xl font-black tracking-[0.5em] uppercase">
          THORGAL
        </h1>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 cursor-pointer group">
          <Globe className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
          <span className="text-[10px] tracking-widest uppercase text-zinc-400 group-hover:text-white">
            EN
          </span>
        </div>
        <Search className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
      </div>
    </nav>
  );
};

export default Navbar;
