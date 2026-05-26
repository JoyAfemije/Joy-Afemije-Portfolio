"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faPaperPlane,
  faCircleCheck,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

const CONTACT_ITEMS = [
  { label: "Phone",    value: "+234 813 388 8972",     href: "tel:+2348133888972",         icon: faPhone       },
  { label: "Email",    value: "joyafemije@gmail.com",  href: "mailto:joyafemije@gmail.com", icon: faEnvelope    },
  { label: "Location", value: "Lagos, Nigeria",         href: "#contact",                   icon: faLocationDot },
];

const SOCIALS = [
  { icon: faGithub,   href: "https://github.com/JoyAfemije",                             label: "GitHub"   },
  { icon: faLinkedin, href: "https://www.linkedin.com/in/joy-afemije-279126282/",         label: "LinkedIn" },
  { icon: faWhatsapp, href: "https://wa.me/2348133888972",                                label: "WhatsApp" },
  { icon: faXTwitter, href: "https://x.com/Joyafemije",                                  label: "Twitter"  },
];

export const Contact = () => {
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [message, setMessage] = useState("");
  const [status,  setStatus]  = useState<"idle" | "sending" | "ok" | "err">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY!,
          name,
          email,
          subject: "Portfolio Contact",
          message,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("ok");
        setName(""); setEmail(""); setMessage("");
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    }
  };

  return (
    <section id="contact" className="py-20 px-5 sm:px-8 md:px-16">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="flex items-center gap-3 mb-3">
            <span className="block w-10 h-0.5 bg-[#8b5cf6]" />
            <span className="font-mono text-[0.72rem] text-[#8b5cf6] uppercase tracking-[0.14em]">
              // Get In Touch
            </span>
            <span className="block w-10 h-0.5 bg-[#8b5cf6]" />
          </div>
          <h2 className="text-[clamp(1.7rem,4vw,2.8rem)] font-bold text-white mb-2">
            Start a <span className="text-[#8b5cf6]">Project</span>
          </h2>
          <p className="text-[#666] text-base max-w-[460px] leading-[1.7]">
            Have an idea? Let&apos;s build something exceptional together.
          </p>
          <a
            href="mailto:joyafemije@gmail.com"
            className="mt-4 inline-flex items-center gap-2 text-[#8b5cf6] font-mono text-[0.85rem] font-semibold border border-[rgba(139,92,246,0.4)] px-5 py-2.5 rounded-full bg-[rgba(139,92,246,0.07)] hover:bg-[#8b5cf6] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
          >
            <FontAwesomeIcon icon={faEnvelope} className="text-sm" />
            joyafemije@gmail.com
          </a>
        </div>

        {/* Grid: info + form */}
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-5 items-start">
          {/* Contact info panel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={slideInFromLeft(0.1)}
            className="card-gradient border border-[rgba(139,92,246,0.18)] rounded-2xl p-6 hover:border-[rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] transition-all duration-300"
          >
            <h3 className="text-xl font-bold text-white mb-2">Let&apos;s Connect</h3>
            <p className="text-[0.86rem] text-[#777] leading-[1.7] mb-6">
              Fill in the form and I&apos;ll get back to you within 24 hours. Or
              reach me directly.
            </p>

            {/* Contact items */}
            <div className="flex flex-col gap-3 mb-7">
              {CONTACT_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-3 bg-[#1a1a1a] border border-[rgba(139,92,246,0.15)] rounded-lg hover:border-[rgba(139,92,246,0.4)] hover:translate-x-1 hover:shadow-[0_0_14px_rgba(139,92,246,0.1)] transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.25)] flex items-center justify-center text-[#8b5cf6] text-sm shrink-0">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>
                  <div>
                    <span className="block text-[0.65rem] text-[#555] uppercase tracking-wide">
                      {item.label}
                    </span>
                    <strong className="block text-[0.86rem] text-white">
                      {item.value}
                    </strong>
                  </div>
                </a>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-3 flex-wrap">
              {SOCIALS.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[#8b5cf6] hover:border-[#8b5cf6] hover:bg-[rgba(139,92,246,0.12)] hover:-translate-y-1 transition-all duration-200 text-base"
                >
                  <FontAwesomeIcon icon={icon} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form panel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={slideInFromRight(0.15)}
            className="card-gradient border border-[rgba(139,92,246,0.18)] rounded-2xl p-6 hover:border-[rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] transition-all duration-300"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[0.7rem] text-[#8b5cf6] uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[rgba(139,92,246,0.18)] rounded-lg text-white text-[0.92rem] outline-none placeholder:text-[#444] focus:border-[rgba(139,92,246,0.55)] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.08)] transition-all duration-200"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[0.7rem] text-[#8b5cf6] uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[rgba(139,92,246,0.18)] rounded-lg text-white text-[0.92rem] outline-none placeholder:text-[#444] focus:border-[rgba(139,92,246,0.55)] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.08)] transition-all duration-200"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[0.7rem] text-[#8b5cf6] uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[rgba(139,92,246,0.18)] rounded-lg text-white text-[0.92rem] outline-none placeholder:text-[#444] focus:border-[rgba(139,92,246,0.55)] focus:shadow-[0_0_0_3px_rgba(139,92,246,0.08)] transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3 bg-[#8b5cf6] text-white font-bold rounded-lg border-2 border-[#8b5cf6] hover:bg-transparent hover:text-[#8b5cf6] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-[0_0_24px_rgba(139,92,246,0.3)]"
              >
                {status === "sending" ? (
                  "Sending…"
                ) : (
                  <>
                    Send Message
                    <FontAwesomeIcon icon={faPaperPlane} className="text-sm" />
                  </>
                )}
              </button>

              {/* Status messages */}
              {status === "ok" && (
                <p className="text-center text-green-400 text-sm font-mono flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faCircleCheck} />
                  Message sent! I&apos;ll be in touch soon.
                </p>
              )}
              {status === "err" && (
                <p className="text-center text-red-400 text-sm font-mono flex items-center justify-center gap-2">
                  <FontAwesomeIcon icon={faCircleXmark} />
                  Something went wrong — please try again.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
