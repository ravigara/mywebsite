"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectProps {
  project: {
    title: string;
    description: string;
    tech: string[];
    link: string;
  };
  index: number;
}

export default function ProjectCard({ project, index }: ProjectProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-neutral-900/60 border border-neutral-800 rounded-3xl overflow-hidden group hover:border-neutral-700 transition-colors flex flex-col h-full"
    >
      <div className="p-8 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-2xl font-semibold text-neutral-50">{project.title}</h3>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-blue-500 transition-colors p-2 -mr-2 -mt-2 bg-neutral-800/50 rounded-full group-hover:bg-neutral-800"
            aria-label={`Visit ${project.title}`}
          >
            <ArrowUpRight size={20} />
          </a>
        </div>
        
        <p className="text-neutral-400 mb-8 leading-relaxed flex-grow">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-neutral-800 text-neutral-300 text-xs font-medium rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
