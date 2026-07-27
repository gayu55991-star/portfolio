"use client";

import { motion } from "framer-motion";

const businessSkills = [
  "Business Development", "Lead Generation", "International Sales", 
  "Client Relationship", "Negotiation", "ERP", "CRM", 
  "Business Communication", "Market Research", "Strategic Planning", 
  "Presentation Skills"
];

const techSkills = [
  "HTML", "CSS", "JavaScript", "Java", "Spring Boot", "MySQL"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row gap-16">
          
          {/* Header Area */}
          <div className="w-full md:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="sticky top-32"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                Core <span className="text-accent">Competencies</span>
              </h2>
              <p className="text-muted text-lg font-body leading-relaxed">
                A unique blend of strategic business acumen and technical understanding, enabling effective cross-functional collaboration and digital-first growth.
              </p>
            </motion.div>
          </div>

          {/* Skills Area */}
          <div className="w-full md:w-2/3 space-y-16">
            
            {/* Business Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-heading font-semibold text-white mb-8 flex items-center">
                <span className="w-8 h-[2px] bg-accent mr-4"></span>
                Business & Strategy
              </h3>
              <div className="flex flex-wrap gap-4">
                {businessSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                    className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-white/90 text-sm font-medium backdrop-blur-sm cursor-default transition-colors duration-300"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Technical Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-heading font-semibold text-white mb-8 flex items-center">
                <span className="w-8 h-[2px] bg-muted mr-4"></span>
                Technical Foundation
              </h3>
              <div className="flex flex-wrap gap-4">
                {techSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.3)" }}
                    className="px-6 py-3 bg-transparent border border-white/10 rounded-full text-muted text-sm font-medium cursor-default transition-all duration-300"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
