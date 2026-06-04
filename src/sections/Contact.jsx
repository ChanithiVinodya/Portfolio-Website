import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C4B5FD', '#F9A8D4', '#93C5FD']
    });
    alert("Thanks for reaching out! (This is a demo, form not actually sent)");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-lavender-50/30 dark:bg-slate-900/10">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900 dark:text-slate-50">Let's <span className="text-gradient">Collaborate</span></h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
            </p>

            <div className="space-y-8">
              <a href="mailto:chanithi@example.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-lavender-100 transition-colors">
                  <Mail className="text-lavender-500 w-7 h-7" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium lowercase">Email Me</div>
                  <div className="text-lg font-bold text-slate-800 dark:text-slate-100">chanithivinodya@gmail.com</div>
                </div>
              </a>

              <div className="flex gap-6 pt-4">
                {[
                  { icon: Github, href: "https://github.com/ChanithiVinodya" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/chanithivinodya" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="w-14 h-14 rounded-full glass flex items-center justify-center hover:scale-110 hover:bg-lavender-100 transition-all"
                  >
                    <social.icon className="w-7 h-7 text-slate-700 dark:text-slate-300" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 relative overflow-hidden"
          >
            {/* Glow Effect */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-softPink-200/40 rounded-full blur-3xl pointer-events-none" />

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-6 py-4 rounded-2xl glass bg-white/40 border-transparent focus:border-lavender-400 focus:bg-white transition-all outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-6 py-4 rounded-2xl glass bg-white/40 border-transparent focus:border-lavender-400 focus:bg-white transition-all outline-none"
                    placeholder="Your email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">Message</label>
                <textarea
                  required
                  rows="5"
                  className="w-full px-6 py-4 rounded-3xl glass bg-white/40 border-transparent focus:border-lavender-400 focus:bg-white transition-all outline-none resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-3 py-5 text-lg"
              >
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
