"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Download, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/gayathtrishanmugam813@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: "New Portfolio Contact",
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        })
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Let's <span className="text-accent">Connect</span>
          </h2>
          <p className="text-muted text-lg font-body">
            Open for new opportunities and collaborations. Reach out to discuss how we can drive growth together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Information (Glass Card) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-white/[0.02] backdrop-blur-xl border border-white/10 p-10 rounded-3xl relative overflow-hidden"
          >
            {/* Portrait inside the card */}
            <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-secondary/50 to-transparent -z-10"></div>
            
            <h3 className="text-3xl font-heading font-bold text-white mb-8">Contact Information</h3>
            
            <div className="space-y-8">
              <a href="mailto:gayathrishanmugam813@gmail.com" className="flex items-center space-x-4 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/50 transition-all duration-300">
                  <Mail className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Email</p>
                  <p className="text-white font-medium group-hover:text-accent transition-colors">gayathrishanmugam813@gmail.com</p>
                </div>
              </a>

              <a href="tel:+918438124189" className="flex items-center space-x-4 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/50 transition-all duration-300">
                  <Phone className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Phone</p>
                  <p className="text-white font-medium group-hover:text-accent transition-colors">+91 8438124189</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/gayathri-shanmugam-7504b7406" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-[#0077b5]/20 group-hover:border-[#0077b5]/50 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0077b5]"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">LinkedIn</p>
                  <p className="text-white font-medium group-hover:text-[#0077b5] transition-colors">Gayathri Shanmugam</p>
                </div>
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-muted mb-4">Location: Gobichettipalayam, Erode, Tamil Nadu, India (Open to Relocation)</p>
              <a href="/Gayathri_S_Resume.pdf" download="Gayathri_S_Resume.pdf" className="inline-flex items-center space-x-2 text-white font-medium hover:text-accent transition-colors group">
                <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
                <span>Download Executive Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-secondary/50 border border-white/5 p-10 rounded-3xl"
          >
            <h3 className="text-3xl font-heading font-bold text-white mb-8">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-muted mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  required
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">Message</label>
                <textarea 
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows={4}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-white text-background font-semibold rounded-xl px-6 py-4 flex items-center justify-center space-x-2 hover:bg-white/90 hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </button>
              
              {status === "success" && (
                <p className="text-green-400 text-sm text-center">Thank you! Your message has been sent successfully.</p>
              )}
              {status === "error" && (
                <p className="text-red-400 text-sm text-center">Unable to send message. Please try again.</p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
