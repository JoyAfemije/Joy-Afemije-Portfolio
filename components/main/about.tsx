"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faArrowRight,
  faLaptopCode,
  faLocationDot,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { motion } from "framer-motion";

import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

const MINI_STATS = [
  { icon: faLaptopCode,    title: "Frontend Dev",    sub: "SQI Certified" },
  { icon: faLocationDot,   title: "Lagos, Nigeria",  sub: "Remote-ready" },
  { icon: faGraduationCap, title: "SQI College ICT", sub: "Framework Certified" },
];

const CODE = `<span style="color:#c792ea">const</span> <span style="color:#82aaff">developer</span> = {
  <span style="color:#f07178">name</span>:      <span style="color:#a78bfa">"Joy Etana"</span>,
  <span style="color:#f07178">role</span>:      <span style="color:#a78bfa">"Frontend Developer"</span>,
  <span style="color:#f07178">stack</span>:     [<span style="color:#a78bfa">"React"</span>, <span style="color:#a78bfa">"JS"</span>, <span style="color:#a78bfa">"Node"</span>],
  <span style="color:#f07178">available</span>: <span style="color:#ff9cac">true</span>
};`;

export const About = () => {
  return (
    <section id="about" className="py-20 px-5 sm:px-8 md:px-16 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-3">
          <span className="block w-10 h-0.5 bg-[#8b5cf6]" />
          <span className="font-mono text-[0.72rem] text-[#8b5cf6] uppercase tracking-[0.14em]">
            // About Me
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start mt-6">
          {/* Left — text + mini-stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInFromLeft(0.1)}
          >
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] font-bold text-white mb-4 leading-tight">
              Turning Ideas Into{" "}
              <em className="not-italic text-[#8b5cf6]">Digital Reality</em>
            </h2>
            <div className="w-14 h-0.5 bg-[#8b5cf6] mb-6" />

            <p className="text-[#888] leading-[1.8] mb-4 text-[0.95rem]">
              I&apos;m a passionate Frontend Developer with a sharp eye for design
              and a love for clean, maintainable code. I specialise in building
              dynamic, responsive interfaces that don&apos;t just look beautiful —
              they perform exceptionally.
            </p>
            <p className="text-[#888] leading-[1.8] mb-8 text-[0.95rem]">
              From crafting pixel-perfect layouts to integrating complex backend
              services, I bring ideas to life across the full web stack. Whether
              it&apos;s a sleek portfolio or a full-scale e-commerce platform, I
              pour craftsmanship into every line.
            </p>

            {/* Mini-stats */}
            <div className="flex flex-col gap-3 mb-8">
              {MINI_STATS.map((s) => (
                <div
                  key={s.title}
                  className="flex items-center gap-4 p-3 card-gradient border border-[rgba(139,92,246,0.18)] rounded-lg hover:border-[rgba(139,92,246,0.45)] hover:shadow-[0_0_18px_rgba(139,92,246,0.12)] hover:translate-x-1 transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.25)] flex items-center justify-center text-[#8b5cf6] text-sm shrink-0">
                    <FontAwesomeIcon icon={s.icon} />
                  </div>
                  <div>
                    <strong className="block text-sm text-white">{s.title}</strong>
                    <span className="text-xs text-[#666]">{s.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3 flex-wrap">
              <a href="#" className="btn-primary text-sm py-2.5 px-6">
                <FontAwesomeIcon icon={faDownload} className="text-xs" />
                Download CV
              </a>
              <a
                href="https://github.com/JoyAfemije"
                target="_blank"
                rel="noreferrer noopener"
                className="btn-ghost text-sm py-2.5 px-6"
              >
                <FontAwesomeIcon icon={faGithub} className="text-sm" />
                GitHub
                <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
              </a>
            </div>
          </motion.div>

          {/* Right — code snippet */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInFromRight(0.2)}
          >
            {/* Code snippet card */}
            <div className="card-gradient border border-[rgba(139,92,246,0.22)] rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4),0_0_40px_rgba(139,92,246,0.06)]">
              {/* Window chrome */}
              <div className="flex items-center gap-3 px-4 py-3 bg-[#1a1a1a] border-b border-[rgba(139,92,246,0.1)]">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-mono text-[0.72rem] text-[#555]">
                  joy.config.js
                </span>
              </div>
              <pre
                className="p-6 font-mono text-[0.82rem] leading-[1.75] overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: CODE }}
              />
            </div>

            {/* Decorative stat cards */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { val: "React", lbl: "SPA Architecture" },
                { val: "Live",  lbl: "on Vercel" },
                { val: "6+",    lbl: "Projects Shipped" },
              ].map((c) => (
                <div
                  key={c.lbl}
                  className="card-gradient border border-[rgba(139,92,246,0.18)] rounded-xl p-4 text-center hover:border-[rgba(139,92,246,0.4)] hover:shadow-[0_0_18px_rgba(139,92,246,0.12)] transition-all duration-200"
                >
                  <span className="block font-mono text-xl font-bold text-[#8b5cf6]">
                    {c.val}
                  </span>
                  <span className="block text-[0.65rem] text-[#555] uppercase tracking-wider mt-1">
                    {c.lbl}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
