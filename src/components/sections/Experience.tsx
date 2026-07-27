"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Business Development Executive",
    company: "Shastika Global Impex Pvt. Ltd.",
    period: "Recent",
    description: "Driving international business growth and expanding global market footprint.",
    responsibilities: [
      "Managed international client communications through executive meetings, strategic calls, and email outreach.",
      "Generated high-quality B2B leads to expand market share in target regions.",
      "Maintained and optimized the ERP sales pipeline for accurate forecasting and seamless operations.",
      "Coordinated with internal teams to ensure timely delivery and client satisfaction.",
      "Conducted rigorous client follow-ups and supported holistic export business development.",
      "Engaged in cross-functional collaboration with development teams to improve ERP features and digital systems."
    ]
  },
  {
    role: "Data Annotation Associate",
    company: "DesiCrew Solutions",
    period: "Previous",
    description: "Contributed to Google's Data Annotation project with a focus on high-precision data handling.",
    responsibilities: [
      "Worked extensively on Google's Data Annotation project.",
      "Maintained exceptionally high quality standards across all data processing tasks.",
      "Performed precise image annotation and complex data validation.",
      "Conducted rigorous accuracy checking to ensure data integrity for ML models."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-secondary relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Professional <span className="text-accent">Journey</span>
          </h2>
          <p className="text-muted text-lg font-body">
            A track record of driving business development, managing client relationships, and ensuring operational excellence.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Timeline Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/0 via-accent/30 to-accent/0"></div>

          <div className="space-y-16 md:space-y-32">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                
                {/* Timeline Dot (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-background border border-white/10 rounded-full items-center justify-center z-10 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  <Briefcase size={20} className="text-accent" />
                </div>

                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:pl-12 lg:pl-16" : "md:pr-12 lg:pr-16"}`}
                >
                  <div className="bg-background/50 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:bg-white/[0.02] hover:border-white/10 transition-all duration-500 group relative overflow-hidden">
                    
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:to-transparent transition-all duration-500 rounded-3xl pointer-events-none"></div>

                    <div className="flex items-center space-x-2 text-accent text-sm font-medium mb-4">
                      <Calendar size={16} />
                      <span>{exp.period}</span>
                    </div>
                    
                    <h3 className="text-2xl font-heading font-bold text-white mb-2">{exp.role}</h3>
                    <h4 className="text-lg text-muted mb-6">{exp.company}</h4>
                    
                    <p className="text-white/80 font-medium mb-6 text-sm">{exp.description}</p>
                    
                    <ul className="space-y-3">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-accent mr-3 mt-1.5 text-xs">◆</span>
                          <span className="text-sm text-muted leading-relaxed">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
                
                {/* Empty Space for layout balancing */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
