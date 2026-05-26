"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

import { REVIEWS } from "@/constants";

export const Reviews = () => {
  return (
    <section id="reviews" className="py-20 px-5 sm:px-8 md:px-16">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="flex items-center gap-3 mb-3">
            <span className="block w-10 h-0.5 bg-[#8b5cf6]" />
            <span className="font-mono text-[0.72rem] text-[#8b5cf6] uppercase tracking-[0.14em]">
              // Client Reviews
            </span>
            <span className="block w-10 h-0.5 bg-[#8b5cf6]" />
          </div>
          <h2 className="text-[clamp(1.7rem,4vw,2.8rem)] font-bold text-white">
            What Clients <span className="text-[#8b5cf6]">Say</span>
          </h2>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col gap-4
                bg-gradient-to-br from-[#1c1929] via-[#151515] to-[#0f0f0f]
                border border-[rgba(139,92,246,0.18)] rounded-2xl p-6
                hover:border-[rgba(139,92,246,0.45)]
                hover:-translate-y-1
                hover:shadow-[0_0_30px_rgba(139,92,246,0.18),0_12px_40px_rgba(0,0,0,0.4)]
                transition-all duration-300"
            >
              {/* Quote icon */}
              <FontAwesomeIcon
                icon={faQuoteLeft}
                className="text-[#8b5cf6] opacity-40 text-2xl"
              />

              {/* Review text */}
              <p className="text-[0.92rem] text-[#888] leading-[1.75] flex-1">
                {review.text}
              </p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-3 border-t border-[rgba(139,92,246,0.1)]">
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full bg-[rgba(139,92,246,0.1)] border-2 border-[rgba(139,92,246,0.3)] flex items-center justify-center font-mono text-[0.78rem] font-bold text-[#8b5cf6] shrink-0">
                  {review.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <strong className="block text-[0.9rem] text-white truncate">
                    {review.name}
                  </strong>
                  <span className="block text-[0.73rem] text-[#555] truncate">
                    {review.role}
                  </span>
                </div>
                {/* Stars */}
                <div className="flex gap-0.5 shrink-0">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <FontAwesomeIcon
                      key={j}
                      icon={faStar}
                      className="text-[#8b5cf6] text-[0.65rem]"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
