import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'Java', level: 90, color: '#f89820' },
    { name: 'Python', level: 85, color: '#3776ab' },
    { name: 'JavaScript', level: 95, color: '#f7df1e' },
    { name: 'React', level: 92, color: '#61dafb' },
    { name: 'React Native', level: 88, color: '#61dafb' },
    { name: 'Node.js', level: 85, color: '#339933' },
    { name: 'Spring Boot', level: 80, color: '#6db33f' },
    { name: 'MySQL', level: 82, color: '#4479a1' },
    { name: 'MongoDB', level: 85, color: '#47a248' },
    { name: 'Firebase', level: 88, color: '#ffca28' },
    { name: 'Docker', level: 75, color: '#2496ed' },
    { name: 'Git', level: 90, color: '#f05032' },
    { name: 'REST APIs', level: 95, color: '#005571' },
  ];

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Tech Stack</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-softPink-400 to-mutedBlue-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10, rotate: 2 }}
              className="glass-card p-6 flex flex-col items-center justify-center group cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/50 dark:bg-slate-800/50 flex items-center justify-center mb-4 shadow-inner group-hover:shadow-md transition-shadow">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shadow-lg"
                  style={{ backgroundColor: skill.color }}
                >
                  {skill.name[0]}
                </div>
              </div>
              <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm md:text-base">{skill.name}</h3>
              
              {/* Progress Indicator */}
              <div className="w-full mt-4 h-1.5 bg-lavender-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-lavender-400 to-softPink-400"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Bubbles Decoration */}
      <div className="absolute top-1/4 -right-10 w-40 h-40 bg-softPink-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-10 w-40 h-40 bg-lavender-200/20 rounded-full blur-3xl" />
    </section>
  );
};

export default Skills;
