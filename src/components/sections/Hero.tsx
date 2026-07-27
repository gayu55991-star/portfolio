"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, BriefcaseBusiness, Sparkles } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50 mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] opacity-30 mix-blend-screen"></div>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between">
        
        {/* Left Content Area */}
        <div className="w-full lg:w-[55%] flex flex-col space-y-8 mt-10 lg:mt-0">
          
          {/* Animated Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center space-x-3 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-2 rounded-full w-max"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            <span className="text-xs md:text-sm font-medium text-white/90">Immediate Joiner • Available for Opportunities</span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-heading font-bold leading-[1.1] tracking-tight">
              Driving <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">Global</span><br />
              Business Growth.
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-xl font-body leading-relaxed">
              Award-winning Business Development Executive specializing in international client relations, strategic CRM, and high-impact sales pipelines.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <a href="#contact" className="group relative px-8 py-4 bg-white text-background font-medium rounded-full overflow-hidden flex items-center gap-2 hover:scale-105 transition-transform duration-300">
              <span className="relative z-10">Contact Me</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-accent transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0"></div>
            </a>
            
            <a href="/Gayathri_S_Resume.pdf" download="Gayathri_S_Resume.pdf" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-medium text-white flex items-center gap-2 hover:border-white/30 transition-all duration-300 backdrop-blur-sm">
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <a href="https://www.linkedin.com/in/gayathri-shanmugam-7504b7406" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 hover:bg-[#0077b5] border border-white/10 rounded-full text-white transition-colors duration-300 backdrop-blur-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </motion.div>

          {/* Key Metrics */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-3 gap-6 pt-12 border-t border-white/10 mt-12"
          >
            <div>
              <p className="text-3xl font-heading font-bold text-white">50+</p>
              <p className="text-sm text-muted mt-1">International Clients</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-white">100%</p>
              <p className="text-sm text-muted mt-1">Pipeline Growth</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-white">24/7</p>
              <p className="text-sm text-muted mt-1">Global Support</p>
            </div>
          </motion.div>

        </div>

        {/* Right Content Area (Portrait & Visuals) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full lg:w-[40%] mt-16 lg:mt-0 relative"
        >
          {/* Main Portrait Container */}
          <div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto rounded-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
            {/* Real Profile Image */}
            <div className="absolute inset-0 bg-secondary/50 backdrop-blur-sm border border-white/10 rounded-2xl flex flex-col items-center justify-center text-muted overflow-hidden">
              <Image 
                src="/img.jpg" 
                alt="Gayathri S" 
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
                onError={(e) => {
                  // Fallback if image not found
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              {/* Fallback text if image doesn't load */}
              <div className="absolute bottom-0 left-0 w-full text-center z-20 bg-gradient-to-t from-black via-black/90 to-transparent pt-32 pb-8 px-4">
                <h3 className="text-3xl md:text-4xl font-heading font-black text-white drop-shadow-2xl tracking-wide">Gayathri S.</h3>
                <p className="text-lg md:text-xl font-bold text-accent drop-shadow-xl mt-2 tracking-widest uppercase">Business Development Executive</p>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 -left-10 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl shadow-2xl flex items-center gap-3 z-20"
          >
            <div className="p-2 bg-accent/20 rounded-lg text-accent">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <p className="text-xs text-muted">Role</p>
              <p className="text-sm font-semibold text-white">BDE</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 -right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl shadow-2xl flex items-center gap-3 z-20"
          >
            <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-xs text-muted">Focus</p>
              <p className="text-sm font-semibold text-white">Lead Gen</p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
