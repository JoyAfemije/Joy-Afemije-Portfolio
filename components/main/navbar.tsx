"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faDownload, faXmark } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useState } from "react";

import { NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 z-50 transition-all duration-300 bg-[rgba(3,0,20,0.88)] backdrop-blur-md border-b border-[rgba(139,92,246,0.14)] shadow-[0_1px_0_rgba(139,92,246,0.08)]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-[66px] flex items-center gap-6">

        {/* Logo */}
        <Link href="#home" className="font-mono text-[1rem] shrink-0 flex-none">
          <span className="text-[#8b5cf6]">&lt;</span>
          <span className="text-[#e4e4e4]">tanaCodes</span>
          <span className="text-[#8b5cf6]">/&gt;</span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex gap-1 ml-auto">
          {NAV_LINKS.map((link, i) => (
            <li key={link.title}>
              <Link
                href={link.link}
                className="font-mono text-[0.8rem] text-[#888] px-3 py-1.5 rounded-md hover:text-[#8b5cf6] hover:bg-[rgba(139,92,246,0.08)] transition-all duration-200"
              >
                <span className="text-[#8b5cf6] mr-1 text-[0.72rem]">0{i + 1}.</span>
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop: Resume CTA + socials */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href="#"
            className="font-mono text-[0.78rem] text-[#8b5cf6] border border-[rgba(139,92,246,0.4)] px-4 py-1.5 rounded-md hover:bg-[#8b5cf6] hover:text-white transition-all duration-200 flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faDownload} className="text-xs" />
            Resume
          </a>
          <div className="flex gap-3">
            {SOCIALS.map(({ name, icon, link }) => (
              <Link
                key={name}
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={name}
                className="w-8 h-8 rounded-lg bg-[#131313] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[#8b5cf6] hover:bg-[rgba(139,92,246,0.15)] hover:border-[#8b5cf6] transition-all duration-200 text-sm"
              >
                <FontAwesomeIcon icon={icon} />
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto w-9 h-9 rounded-lg bg-[#131313] border border-[rgba(139,92,246,0.2)] flex items-center justify-center text-[#8b5cf6] focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} className="text-base" />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[rgba(3,0,20,0.97)] border-t border-[rgba(139,92,246,0.12)] px-5 py-5 flex flex-col gap-3">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.title}
              href={link.link}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-[0.88rem] text-[#aaa] hover:text-[#8b5cf6] transition-colors py-2 border-b border-[rgba(139,92,246,0.07)] last:border-0"
            >
              <span className="text-[#8b5cf6] mr-2 text-[0.72rem]">0{i + 1}.</span>
              {link.title}
            </Link>
          ))}
          <a
            href="#"
            className="font-mono text-[0.82rem] text-[#8b5cf6] border border-[rgba(139,92,246,0.4)] px-4 py-2 rounded-md text-center mt-1 flex items-center justify-center gap-2"
          >
            <FontAwesomeIcon icon={faDownload} className="text-xs" />
            Resume
          </a>
          <div className="flex gap-3 mt-1">
            {SOCIALS.map(({ name, icon, link }) => (
              <Link
                key={name}
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={name}
                className="w-10 h-10 rounded-lg bg-[#131313] border border-[rgba(139,92,246,0.25)] flex items-center justify-center text-[#8b5cf6] hover:bg-[rgba(139,92,246,0.15)] hover:border-[#8b5cf6] transition-all duration-200 text-base"
              >
                <FontAwesomeIcon icon={icon} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
