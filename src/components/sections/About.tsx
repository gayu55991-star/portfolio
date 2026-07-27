"use client";

import { motion } from "framer-motion";
import { Target, Users, TrendingUp, Handshake } from "lucide-react";

const expertise = [
  {
    icon: <Users className="text-accent" size={24} />,
    title: "International Client Handling",
    description: "Building and sustaining long-term relationships with global stakeholders across diverse markets."
  },
  {
    icon: <TrendingUp className="text-accent" size={24} />,
    title: "Sales Pipeline Management",
    description: "Strategic execution of ERP sales pipelines, ensuring consistent revenue growth and operational alignment."
  },
  {
    icon: <Target className="text-accent" size={24} />,
    title: "Strategic Lead Generation",
    description: "Identifying high-value B2B prospects and executing targeted outreach to expand market presence."
  },
  {
    icon: <Handshake className="text-accent" size={24} />,
    title: "Cross-functional Collaboration",
    description: "Partnering seamlessly with development and internal teams to enhance digital systems and client solutions."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block"></div>
      <div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <p className="text-accent font-medium tracking-wider uppercase text-sm">About Me</p>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">
                Transforming Connections into <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-muted">Strategic Growth.</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-muted font-body leading-relaxed text-lg">
              <p>
                As a Business Development Executive, I specialize in forging robust international client relationships and driving measurable business growth. My expertise lies in full-cycle lead generation, strategic negotiation, and managing complex ERP sales pipelines to ensure operational excellence.
              </p>
              <p>
                I thrive in cross-functional environments, bridging the gap between technical development teams and high-level client needs to deliver solutions that propel businesses forward on a global scale.
              </p>
            </div>
            
            <div className="pt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-accent"></div>
                <p className="text-white font-medium">Strong Communication & Presentation Skills</p>
              </div>
            </div>
          </motion.div>

          {/* Expertise Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white/[0.02] border border-white/[0.05] p-6 rounded-2xl hover:bg-white/[0.04] hover:border-white/10 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-heading font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
