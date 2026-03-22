"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Copy, CheckCircle2, Loader2, ArrowUpRight } from "lucide-react";

const ACCESS_KEY = "a1854ee5-6d58-4752-aa9e-b1bc718af350";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", message: ""
  });

  const email = "sakshamnoida37@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setShowToast(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold font-heading mb-4 inline-block relative">
            Let&apos;s Build Together
            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-primary rounded-full" />
          </h2>
          <p className="text-textSecondary max-w-2xl mt-4">
            Open to ML/AI internships, research collaborations, and interesting
            problems. Currently based in Noida, India.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            {/* Email */}
            <div
              onClick={handleCopy}
              className="group flex items-center justify-between p-5 bg-card rounded-xl border border-border hover:border-primary/50 cursor-pointer transition-all duration-300 hover:bg-surface/50"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-xs text-textSecondary font-medium uppercase tracking-wider">
                    Email
                  </p>
                  <div className="overflow-hidden h-6">
                    <p className="text-sm font-bold text-textPrimary group-hover:-translate-y-full transition-transform duration-300">
                      Click to copy
                    </p>
                    <p className="text-sm font-bold text-primary group-hover:-translate-y-full transition-transform duration-300">
                      {copied ? "Copied!" : email}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-textSecondary group-hover:text-primary transition-colors">
                {copied
                  ? <CheckCircle2 size={18} className="text-green-500" />
                  : <Copy size={18} />}
              </div>
            </div>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/saksham14sharma"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-5 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:bg-surface/50"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <Linkedin size={22} />
                </div>
                <div>
                  <p className="text-xs text-textSecondary font-medium uppercase tracking-wider">
                    LinkedIn
                  </p>
                  <div className="overflow-hidden h-6">
                    <p className="text-sm font-bold text-textPrimary group-hover:-translate-y-full transition-transform duration-300">
                      Let&apos;s connect
                    </p>
                    <p className="text-sm font-bold text-primary group-hover:-translate-y-full transition-transform duration-300">
                      View Profile
                    </p>
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-textSecondary group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
              />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Dumbsham"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-5 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:bg-surface/50"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <Github size={22} />
                </div>
                <div>
                  <p className="text-xs text-textSecondary font-medium uppercase tracking-wider">
                    GitHub
                  </p>
                  <div className="overflow-hidden h-6">
                    <p className="text-sm font-bold text-textPrimary group-hover:-translate-y-full transition-transform duration-300">
                      See my work
                    </p>
                    <p className="text-sm font-bold text-primary group-hover:-translate-y-full transition-transform duration-300">
                      View Repos
                    </p>
                  </div>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-textSecondary group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
              />
            </a>

            {/* Location */}
            <div className="group flex items-center justify-between p-5 bg-card rounded-xl border border-border transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-all duration-300">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs text-textSecondary font-medium uppercase tracking-wider">
                    Location
                  </p>
                  <p className="text-sm font-bold text-textPrimary">
                    Noida, India
                  </p>
                </div>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 font-medium">
                Open to Remote
              </span>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-card p-8 rounded-xl border border-border relative overflow-hidden"
          >
            <AnimatePresence>
              {showToast && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500/10 text-green-500 px-4 py-2 rounded-md border border-green-500/20 flex items-center gap-2 backdrop-blur-sm z-20 whitespace-nowrap"
                >
                  <CheckCircle2 size={16} />
                  <span className="font-medium text-sm">Message sent! I&apos;ll reply soon.</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-textSecondary">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-textSecondary">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-textSecondary">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Hi Saksham, I'd like to discuss..."
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary text-background font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(255,107,43,0.3)] hover:shadow-[0_0_25px_rgba(255,107,43,0.5)] transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
              >
                {isLoading
                  ? <><Loader2 size={18} className="animate-spin" /> Sending...</>
                  : "Send Message"
                }
              </button>
            </form>
          </motion.div>
        </div>

        {/* Bottom badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-24 flex flex-col items-center justify-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-surface border border-border shadow-[0_0_15px_rgba(34,197,94,0.1)]">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-semibold uppercase tracking-wider text-green-400">
              Available for Summer 2026 Internships
            </span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-textPrimary font-heading">
            Looking for an Agentic AI Engineer?
          </h3>
        </motion.div>
      </div>
    </section>
  );
}