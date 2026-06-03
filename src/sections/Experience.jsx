import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "BSc (Hons) in Software Engineering",
      institution: "State University of Technology",
      date: "2022 - Present",
      description: "Focusing on Software Architecture, AI, and Cloud Computing. Consistent Dean's List awardee.",
      icon: GraduationCap,
      color: "bg-lavender-100"
    },
    {
      title: "Full Stack Development Certification",
      institution: "TechAcademy Pro",
      date: "2023",
      description: "Intensive training in modern web technologies including React, Node.js and AWS.",
      icon: Award,
      color: "bg-softPink-100"
    },
    {
      title: "Open Source Contributor",
      institution: "GitHub Community",
      date: "2023 - Present",
      description: "Contributing to various web-based tools and localizing tech documentation.",
      icon: Briefcase,
      color: "bg-mutedBlue-100"
    }
  ];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">My Journey</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-lavender-400 to-mutedBlue-400 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row gap-8 items-start relative group"
            >
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-[34px] top-20 bottom-[-48px] w-0.5 bg-lavender-200 dark:bg-slate-800 hidden md:block" />
              )}
              
              <div className={`p-5 rounded-3xl ${exp.color} dark:bg-slate-800 shadow-lg z-10 transition-transform group-hover:scale-110`}>
                <exp.icon className="w-8 h-8 text-slate-700 dark:text-lavender-400" />
              </div>
              
              <div className="glass-card p-8 flex-1 group-hover:bg-white/80 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-2xl font-display font-bold text-slate-800 dark:text-slate-100">{exp.title}</h3>
                  <span className="px-4 py-1 rounded-full bg-lavender-50 dark:bg-slate-800 text-lavender-600 dark:text-lavender-300 text-sm font-semibold">
                    {exp.date}
                  </span>
                </div>
                <div className="text-lg font-medium text-lavender-500 mb-4">{exp.institution}</div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
