import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Github } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto text-center z-10"
      >
        <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full glass mb-8">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
            👋 Available for Internship 2026
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-display font-bold leading-tight mb-6 text-slate-900 dark:text-white"
        >
          Hi, I’m <span className="text-gradient">Chanithi Vinodya</span>
        </motion.h1>

        <motion.h2 variants={itemVariants} className="text-xl md:text-3xl font-display font-medium text-slate-600 dark:text-slate-200 mb-8 max-w-3xl mx-auto">
          Software Engineering Undergraduate
          <span className="block mt-4 text-lg md:text-xl font-normal text-slate-500 dark:text-slate-400">
            Full Stack Developer | Mobile App Developer | AI Enthusiast
          </span>
        </motion.h2>

        <motion.p variants={itemVariants} className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
          Crafting digital experiences that merge elegance with machine intelligence. I build seamless, user-centric applications from vision to reality.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to="projects" smooth={true} className="cursor-pointer group">
            <button className="btn-primary flex items-center gap-2 group-hover:gap-4 transition-all">
              View Projects <ArrowRight className="w-5 h-5" />
            </button>
          </Link>

          <div className="flex gap-4">
            <a
              href="/CV.pdf"
              download="Chanithi_Vinodya_CV.pdf"
              className="btn-outline flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-5 h-5" /> CV
            </a>
            <Link to="contact" smooth={true} className="cursor-pointer">
              <button className="p-3 rounded-full glass hover:bg-lavender-50 dark:hover:bg-slate-800 transition-colors">
                <Github className="w-6 h-6 text-slate-700 dark:text-slate-300" />
              </button>
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Hero Decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[20%] right-[10%] w-64 h-64 border-2 border-lavender-200/30 rounded-full border-dashed hidden lg:block"
      />
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-[20%] left-[10%] w-12 h-12 bg-softPink-200/50 rounded-2xl rotate-12 blur-sm hidden lg:block"
      />
    </section>
  );
};

export default Hero;
