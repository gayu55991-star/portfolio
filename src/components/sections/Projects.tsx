"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Amazon Seller Dashboard",
    category: "Web Application",
    description: "An interactive and robust dashboard built for sellers to manage operations efficiently. The system provides real-time analytics, inventory tracking, and seamless product management within a modern UI.",
    businessImpact: "Streamlined seller operations, reducing inventory tracking time and providing actionable insights for sales growth.",
    techStack: ["HTML", "CSS", "JavaScript", "Spring Boot", "MySQL"],
    image: "/projects/amazon_dashboard.png",
    color: "from-blue-900/40 to-background"
  },
  {
    title: "Women's Safety & Security System",
    category: "Security Platform",
    description: "A comprehensive emergency alert and tracking system. Features include real-time location tracking, instant emergency contact notifications, secure authentication, and a responsive complaint registration portal.",
    businessImpact: "Delivered a critical digital solution addressing personal security, ensuring fast response times and highly secure data management.",
    techStack: ["HTML", "CSS", "Java", "MySQL"],
    image: "/projects/womens_safety_app.png",
    color: "from-purple-900/40 to-background"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-background relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Selected <span className="text-accent">Projects</span>
          </h2>
          <p className="text-muted text-lg font-body max-w-2xl">
            A showcase of technical implementations highlighting cross-functional collaboration and digital problem-solving.
          </p>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              
              {/* Project Image/Visual */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2"
              >
                <div className={`relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br ${project.color} border border-white/10 group shadow-2xl`}>
                  {/* Realistic Image with Zoom on Hover */}
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-background/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </motion.div>

              {/* Project Content */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full lg:w-1/2 space-y-8"
              >
                <div>
                  <p className="text-accent font-medium mb-3 text-sm tracking-wide uppercase">{project.category}</p>
                  <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">{project.title}</h3>
                  <p className="text-muted text-lg leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <motion.div 
                  whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.04)" }}
                  className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl space-y-3 transition-colors duration-300"
                >
                  <h4 className="text-white font-heading font-semibold text-lg">Business Impact</h4>
                  <p className="text-muted text-sm leading-relaxed">{project.businessImpact}</p>
                </motion.div>

                <div>
                  <h4 className="text-white font-heading font-medium mb-4">Technology Stack</h4>
                  <div className="flex flex-wrap gap-3">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="px-4 py-2 bg-secondary border border-white/10 rounded-lg text-white/80 text-xs font-medium tracking-wide">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
