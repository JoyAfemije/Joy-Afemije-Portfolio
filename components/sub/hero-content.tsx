"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faComments } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

const ROLES = [
  "Frontend Developer",
  "React Specialist",
  "UI/UX Craftsperson",
  "Full-Stack Explorer",
];

const STATS = [
  { label: "Projects",      target: 5,  suffix: "+" },
  { label: "Yrs Exp",       target: 2,  suffix: "+" },
  { label: "Clients",       target: 10, suffix: "+" },
  { label: "Technologies",  target: 10, suffix: "+" },
];

export const HeroContent = () => {
  // ── Typewriter ──────────────────────────────────────────────────────────
  const [roleText, setRoleText] = useState("");
  const [roleIdx, setRoleIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    const delay = deleting ? 50 : 88;
    const id = setTimeout(() => {
      if (!deleting) {
        setRoleText(current.slice(0, roleText.length + 1));
        if (roleText.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setRoleText(current.slice(0, roleText.length - 1));
        if (roleText.length - 1 === 0) {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % ROLES.length);
        }
      }
    }, delay);
    return () => clearTimeout(id);
  }, [roleText, deleting, roleIdx]);

  // ── Animated counters ────────────────────────────────────────────────────
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const DURATION = 1600;
    const STEP = 16;
    STATS.forEach((stat, i) => {
      const inc = stat.target / (DURATION / STEP);
      let cur = 0;
      const timer = setInterval(() => {
        cur += inc;
        if (cur >= stat.target) {
          setCounts((prev) => { const n = [...prev]; n[i] = stat.target; return n; });
          clearInterval(timer);
        } else {
          setCounts((prev) => { const n = [...prev]; n[i] = Math.floor(cur); return n; });
        }
      }, STEP);
    });
  }, []);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col items-start justify-center px-5 sm:px-8 md:px-20 pt-28 pb-12 w-full z-[20] max-w-4xl"
    >
      {/* Available badge */}
      <motion.div
        variants={slideInFromTop}
        className="flex items-center gap-3 mb-6 py-2 px-4 border border-[rgba(139,92,246,0.35)] rounded-full bg-[rgba(139,92,246,0.06)]"
      >
        <span
          className="w-2 h-2 rounded-full bg-green-500 shrink-0 dot-pulse"
        />
        <span className="text-[#8b5cf6] text-sm font-mono">Available for Work</span>
      </motion.div>

      {/* Greeting */}
      <motion.p
        variants={slideInFromLeft(0.2)}
        className="font-mono text-[#888] text-base mb-2"
      >
        Hello, I&apos;m
      </motion.p>

      {/* Name */}
      <motion.h1 variants={slideInFromLeft(0.3)} className="font-bold text-white leading-none mb-5">
        <span className="block text-[clamp(2.2rem,7vw,5.5rem)] tracking-[0.06em]">
          AFEMIJE
        </span>
        <span className="block text-[clamp(1.8rem,5.5vw,4.8rem)] tracking-[0.04em]">
          JOY{" "}
          <span className="text-[#8b5cf6]">ETANA</span>
        </span>
      </motion.h1>

      {/* Typewriter role */}
      <motion.div
        variants={slideInFromLeft(0.4)}
        className="flex items-center gap-2 font-mono text-[#8b5cf6] text-base sm:text-lg mb-5"
      >
        <span className="opacity-40">&gt;_</span>
        <span>{roleText}</span>
        <span className="cursor-blink text-[#8b5cf6]">|</span>
      </motion.div>

      {/* Description */}
      <motion.p
        variants={slideInFromLeft(0.5)}
        className="text-[#888] max-w-[540px] leading-[1.75] mb-8 text-[0.95rem]"
      >
        Crafting pixel-perfect, performant web experiences that live at the
        intersection of clean code and compelling design.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div variants={slideInFromLeft(0.6)} className="flex gap-3 flex-wrap mb-10">
        <a href="#projects" className="btn-primary text-sm">
          View My Work
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </a>
        <a href="#contact" className="btn-ghost text-sm">
          <FontAwesomeIcon icon={faComments} className="text-xs" />
          Let&apos;s Talk
        </a>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        variants={slideInFromRight(0.7)}
        className="grid grid-cols-2 sm:grid-cols-4 gap-px border border-[rgba(139,92,246,0.18)] rounded-xl bg-[rgba(139,92,246,0.08)] overflow-hidden w-full max-w-[480px]"
      >
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1 px-4 py-4 bg-[rgba(3,0,20,0.5)] text-center"
          >
            <span className="text-2xl sm:text-3xl font-extrabold text-[#8b5cf6] leading-none font-mono">
              {counts[i]}{stat.suffix}
            </span>
            <span className="text-[0.65rem] text-[#555] uppercase tracking-wider">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};
