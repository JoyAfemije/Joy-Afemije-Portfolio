"use client";

import { motion } from "framer-motion";

import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-5 sm:px-8 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="flex items-center gap-3 mb-3">
            <span className="block w-10 h-0.5 bg-[#8b5cf6]" />
            <span className="font-mono text-[0.72rem] text-[#8b5cf6] uppercase tracking-[0.14em]">
              // Selected Work
            </span>
            <span className="block w-10 h-0.5 bg-[#8b5cf6]" />
          </div>
          <h2 className="text-[clamp(1.7rem,4vw,2.8rem)] font-bold text-white mb-3">
            Featured <span className="text-[#8b5cf6]">Projects</span>
          </h2>
          <p className="text-[#666] text-base max-w-[480px] leading-[1.7]">
            A selection of real-world projects built from the ground up.
          </p>
        </div>

        {/* 3-column card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
            >
              <ProjectCard
                src={project.image}
                title={project.title}
                description={project.description}
                link={project.link}
                tags={project.tags}
                badge={project.badge}
                num={project.num}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
