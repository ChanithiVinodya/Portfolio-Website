import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'Java', level: 90, color: '#007396', slug: 'java' },
    { name: 'Python', level: 85, color: '#3776ab', slug: 'python' },
    { name: 'JavaScript', level: 95, color: '#f7df1e', slug: 'javascript' },
    { name: 'React', level: 92, color: '#61dafb', slug: 'react' },
    { name: 'React Native', level: 88, color: '#61dafb', slug: 'react' },
    { name: 'Node.js', level: 85, color: '#339933', slug: 'nodedotjs' },
    { name: 'Spring Boot', level: 80, color: '#6db33f', slug: 'springboot' },
    { name: 'MySQL', level: 82, color: '#4479a1', slug: 'mysql' },
    { name: 'MongoDB', level: 85, color: '#47a248', slug: 'mongodb' },
    { name: 'Firebase', level: 88, color: '#ffca28', slug: 'firebase' },
    { name: 'Docker', level: 75, color: '#2496ed', slug: 'docker' },
    { name: 'Git', level: 90, color: '#f05032', slug: 'git' },
    { name: 'REST APIs', level: 95, color: '#005571', slug: 'insomnia' },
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
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900 dark:text-slate-50">Tech Stack</h2>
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
              <div className="w-16 h-16 rounded-2xl bg-white/50 dark:bg-slate-800/50 flex items-center justify-center mb-4 shadow-inner group-hover:shadow-md transition-shadow relative overflow-hidden">
                <img
                  src={`https://cdn.simpleicons.org/${skill.slug}/${skill.color.replace('#', '')}`}
                  alt={skill.name}
                  className="w-10 h-10 object-contain group-hover:scale-110 transition-transform z-10"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div
                  className="absolute inset-0 hidden items-center justify-center font-bold text-white text-xl"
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
