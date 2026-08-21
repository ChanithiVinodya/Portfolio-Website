import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "InstaBrief",
      description:
        "AI-powered news summarization platform that distills complex news articles into concise, multi-lingual briefs using advanced NLP.",
      image:
        "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop",
      tags: ["React", "Node.js", "Spring Boot", "NLP", "Docker", "Firebase"],
      github: "https://github.com/ChanithiVinodya/Insta-Brief",
      demo: "#",
      color: "from-lavender-400 to-mutedBlue-400",
    },
    {
      title: "TruthLens",
      description:
        "A specialized mobile application designed to detect hallucinations and inconsistencies in AI-generated content to ensure factual accuracy.",
      image: "/splash.png",
      tags: ["React Native", "Node.js", "MongoDB", "OpenAI API", "NLP"],
      github: "https://github.com/ChanithiVinodya/TruthLens",
      demo: "#",
      color: "from-softPink-400 to-peach-400",
    },

    {
      title: "Pulse",
      description:
        "A responsive social media web application featuring authentication, posts, comments, likes, follows, and user profiles.",
      image: "/pulseCover.jpg",
      tags: ["Express.js", "Node.js", "PostgreSQL", "Prisma", "Neon"],
      github:
        "https://github.com/ChanithiVinodya/Pulse---A-Mini-Social-Media-Platform",
      demo: "#",
      color: "from-lavender-400 to-mutedBlue-400",
    },
    {
      title: "NIC-Issuing-Platform",
      description:
        "A web-based NIC issuing system with an admin review and assignment module to verify applications and assign processing tasks efficiently.",
      image: "https://island.lk/wp-content/uploads/2025/05/Nic.webp",
      tags: ["Microsoft SQL Server", "Spring Boot", "Java", "HTML", "CSS"],
      github: "https://github.com/ChanithiVinodya/nic-issuing-platform",
      demo: "#",
      color: "from-softPink-400 to-peach-400",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6 bg-white/30 dark:bg-slate-900/10 backdrop-blur-sm"
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900 dark:text-slate-50">
            Featured Work
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-mutedBlue-400 to-lavender-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-4">
                <div className="relative h-64 overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-40 mix-blend-overlay group-hover:opacity-20 transition-opacity z-10`}
                  />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 flex gap-2 z-20">
                    <a
                      href={project.github}
                      className="p-2 bg-white/90 dark:bg-slate-800/90 rounded-full hover:bg-white dark:hover:bg-slate-700 transition-colors shadow-lg"
                    >
                      <Github className="w-5 h-5 text-slate-700 dark:text-slate-100" />
                    </a>
                    <a
                      href={project.demo}
                      className="p-2 bg-white/90 dark:bg-slate-800/90 rounded-full hover:bg-white dark:hover:bg-slate-700 transition-colors shadow-lg"
                    >
                      <ExternalLink className="w-5 h-5 text-slate-700 dark:text-slate-100" />
                    </a>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-display font-bold mb-4 text-slate-800 dark:text-white group-hover:text-lavender-500 transition-colors uppercase tracking-wider">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-lavender-50 dark:bg-slate-800 text-lavender-600 dark:text-lavender-300 text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
