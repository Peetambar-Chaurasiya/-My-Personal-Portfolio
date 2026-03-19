import React from "react";

const Logo = () => (
  <div className="flex items-center gap-2 group cursor-pointer">
    {/* SVG Icon */}
    <div className="bg-[#fb923c]/10 p-1.5 rounded-lg group-hover:bg-[#fb923c]/20 transition-all duration-300">
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="#fb923c" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="transform group-hover:rotate-12 transition-transform duration-300"
      >
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
        <line x1="12" y1="9" x2="12" y2="15" stroke="white" strokeWidth="2"></line>
      </svg>
    </div>

    {/* Brand Name */}
    <span className="text-xl font-bold tracking-tight text-white group-hover:text-[#fb923c] transition-colors duration-300">
      Peetambar<span className="text-[#fb923c]">.dev</span>
    </span>
  </div>
);
export default Logo;