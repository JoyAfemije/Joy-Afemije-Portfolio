"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { SkillText } from "@/components/sub/skill-text";
import { SKILL_DATA } from "@/constants";

const TOOLS = [
  "WordPress",
  "UI/UX Design",
  "Responsive Design",
  "cPanel / Hosting",
  "Team Collaboration",
  "Git / GitHub",
  "Figma",
  "Agile / Scrum",
];

export const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 relative overflow-hidden py-20 px-5 sm:px-8 md:px-16"
    >
      <SkillText />

      {/* Two-column grid: tech icons (left) + tools card (right) */}
      <div className="w-full max-w-5xl grid md:grid-cols-[1.1fr_0.9fr] gap-6 items-start">

        {/* ── Left: Tech stack logos — NO card wrapper ─────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-[0.72rem] text-[#8b5cf6] uppercase tracking-[0.14em] mb-5 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-[#8b5cf6]" />
            Technologies
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-5 items-center justify-items-center">
            {SKILL_DATA.map((skill, i) => (
              <motion.div
                key={skill.skill_name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                className="group flex flex-col items-center gap-2 cursor-default"
                title={skill.skill_name}
              >
                <div className="w-16 h-16 rounded-xl bg-[#131313] border border-[rgba(139,92,246,0.15)] flex items-center justify-center group-hover:border-[rgba(139,92,246,0.5)] group-hover:shadow-[0_0_16px_rgba(139,92,246,0.2)] transition-all duration-200">
                  <Image
                    src={`/skills/${skill.image}`}
                    width={skill.width}
                    height={skill.height}
                    alt={skill.skill_name}
                    style={{
                      width: Math.min(skill.width, 40),
                      height: Math.min(skill.height, 40),
                      objectFit: "contain",
                    }}
                  />
                </div>
                <span className="text-[0.6rem] text-[#555] group-hover:text-[#8b5cf6] transition-colors duration-200 text-center leading-tight">
                  {skill.skill_name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Right: Tools & Practices card ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-gradient border border-[rgba(139,92,246,0.18)] rounded-xl p-6 hover:border-[rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] transition-all duration-300"
        >
          {/* Tools & Practices */}
          <h3 className="font-mono text-[0.72rem] text-[#8b5cf6] uppercase tracking-[0.14em] mb-5 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-[#8b5cf6]" /> Tools &amp; Practices
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center py-1.5 px-3.5 bg-[#1a1a1a] border border-[rgba(139,92,246,0.18)] rounded-full font-mono text-[0.78rem] text-[#ccc] hover:border-[#8b5cf6] hover:text-[#8b5cf6] hover:bg-[rgba(139,92,246,0.07)] transition-all duration-200 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* Version Control */}
          <h3 className="font-mono text-[0.72rem] text-[#8b5cf6] uppercase tracking-[0.14em] mb-4 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-[#8b5cf6]" /> Version Control
          </h3>
          <div className="flex flex-col gap-2">
            {[
              { name: "Git",    sub: "Branching · Merging · Rebasing", letter: "G" },
              { name: "GitHub", sub: "PRs · Issues · Collaboration",   letter: "GH" },
            ].map((v) => (
              <div
                key={v.name}
                className="flex items-center gap-3 p-3 bg-[#1a1a1a] border border-[rgba(139,92,246,0.15)] rounded-lg hover:border-[rgba(139,92,246,0.4)] hover:translate-x-1 hover:shadow-[0_0_14px_rgba(139,92,246,0.12)] transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.25)] flex items-center justify-center text-[#8b5cf6] font-mono text-[0.65rem] font-bold shrink-0">
                  {v.letter}
                </div>
                <div>
                  <strong className="block text-sm text-white">{v.name}</strong>
                  <span className="text-xs text-[#666]">{v.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background video (dim) */}
      <div className="w-full h-full absolute -z-10 opacity-10">
        <video
          className="w-full h-auto"
          preload="false"
          playsInline
          loop
          muted
          autoPlay
        >
          <source src="/videos/skills-bg.webm" type="video/webm" />
        </video>
      </div>
    </section>
  );
};
