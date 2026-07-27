"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background py-12 border-t border-white/10 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-24 bg-accent/5 blur-[100px]"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row justify-between items-center">
        
        <div className="mb-6 md:mb-0">
          <a href="#" className="text-2xl font-heading font-bold tracking-tight text-white group">
            Gayathri <span className="text-accent">S.</span>
          </a>
          <p className="text-muted text-sm mt-2 font-body">
            Driving Global Business Growth
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:text-background transition-all duration-300 mb-6 group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
          
          <p className="text-muted text-sm font-body text-center md:text-right">
            &copy; {new Date().getFullYear()} Gayathri Shanmugam. All rights reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
}
