import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-lavender-100 dark:border-slate-800 bg-white/50 dark:bg-slate-950 backdrop-blur-md">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl font-display font-bold text-gradient"
          >
            Chanithi Vinodya
          </motion.div>
          
          <div className="text-slate-500 dark:text-slate-400 text-sm text-center md:text-right">
            <p>© {new Date().getFullYear()} All rights reserved. Designed & Built with ❤️ by Chanithi.</p>
            <p className="mt-1">Crafted with React, Tailwind & Framer Motion.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
