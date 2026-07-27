"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Science in Information Technology",
    institution: "Gobi Arts and Science College",
    description: "Focus on core computer science principles, software development, and modern information systems.",
    icon: <GraduationCap className="text-accent" size={32} />
  },
  {
    degree: "Java Full Stack Development",
    institution: "Professional Certification",
    description: "Comprehensive training in front-end and back-end development utilizing Java, Spring Boot, and modern web technologies.",
    icon: <Award className="text-accent" size={32} />
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-secondary relative border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Education & <span className="text-accent">Credentials</span>
          </h2>
          <p className="text-muted text-lg font-body">
            Academic foundation and specialized training that bridge technical understanding with business strategy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative bg-background/50 border border-white/10 p-8 rounded-3xl overflow-hidden hover:bg-background/80 transition-colors duration-500"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-700 transform translate-x-4 -translate-y-4">
                {item.icon}
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:border-accent/30 transition-colors duration-500">
                  {item.icon}
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-white mb-3 leading-tight">{item.degree}</h3>
                <h4 className="text-lg text-accent mb-6 font-medium">{item.institution}</h4>
                <p className="text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
