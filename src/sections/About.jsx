import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Brain, Layout, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Projects Completed', value: '6+', icon: Award },
    { label: 'Technologies Learned', value: '12+', icon: Code2 },
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900 dark:text-slate-50">About Me</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-lavender-400 to-softPink-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-display font-semibold text-slate-800 dark:text-slate-100">
              Transforming Complex Problems into <span className="text-gradient">Elegant Solutions</span>
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              I am a Third-year Software Engineering student driven by a curiosity for how things work and a passion for creating meaningful digital experiences. My journey is fueled by a blend of technical rigour and creative design.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              I specialize in full-stack development, with a deep interest in AI applications and intuitive UI/UX design. I believe that technology should not only be functional but also beautiful and accessible.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              {stats.map((stat, index) => (
                <div key={index} className="glass-card p-6 border-lavender-100 hover:border-lavender-300 transform hover:-translate-y-2 group">
                  <stat.icon className="w-10 h-10 text-lavender-500 mb-4 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass p-4 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-lavender-200 to-softPink-200 opacity-20 group-hover:opacity-40 transition-opacity" />
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop"
                alt="Working"
                className="w-full h-full object-cover rounded-2xl shadow-inner"
              />
            </div>

            {/* Overlay Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card p-4 flex items-center gap-3 backdrop-blur-xl"
            >
              <div className="w-10 h-10 bg-softPink-100 rounded-full flex items-center justify-center">
                <Brain className="text-softPink-500 w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium lowercase">Focused on</div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-100">AI & ML</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass-card p-4 flex items-center gap-3 shadow-xl"
            >
              <div className="w-10 h-10 bg-lavender-100 dark:bg-lavender-900/30 rounded-full flex items-center justify-center">
                <Layout className="text-lavender-500 w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium lowercase">Expertise in</div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-100">UI/UX Design</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
