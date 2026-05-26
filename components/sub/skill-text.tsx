"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

export const SkillText = () => {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[10px] border border-[rgba(139,92,246,0.5)] opacity-[0.9]"
      >
        <FontAwesomeIcon
          icon={faCode}
          className="text-[#8b5cf6] mr-[10px] text-base"
        />
        <h1 className="Welcome-text text-[13px]">My Tech Stack</h1>
      </motion.div>

      <motion.div
        variants={slideInFromLeft(0.5)}
        className="text-[clamp(1.4rem,3.5vw,1.9rem)] text-white font-semibold mt-[10px] text-center mb-[10px] px-4"
      >
        Technologies I wield to build{" "}
        <span className="text-[#8b5cf6]">exceptional</span> products.
      </motion.div>

      <motion.div
        variants={slideInFromRight(0.5)}
        className="cursive text-[1.1rem] text-[#555] mb-10 mt-[8px] text-center"
      >
        From pixel-perfect UIs to robust backends.
      </motion.div>
    </div>
  );
};
