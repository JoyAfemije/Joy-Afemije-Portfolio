import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="w-full bg-transparent border-t border-[rgba(139,92,246,0.12)] py-8 px-5 sm:px-6">
      <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-8 flex-wrap">

        {/* Logo */}
        <div className="font-mono text-[1rem] shrink-0">
          <span className="text-[#8b5cf6]">&lt;</span>
          <span className="text-[#e4e4e4]">tanaCodes</span>
          <span className="text-[#8b5cf6]">/&gt;</span>
        </div>

        {/* Copyright */}
        <p className="flex-1 text-center text-[0.82rem] text-[#444] sm:text-left">
          &copy; {new Date().getFullYear()} Joy Afemije &middot; Built with passion &amp; code
        </p>

        {/* Quick links */}
        <ul className="flex gap-5 flex-wrap justify-center">
          {[
            { label: "Home",     href: "#home"     },
            { label: "About",    href: "#about"    },
            { label: "Projects", href: "#projects" },
            { label: "Contact",  href: "#contact"  },
          ].map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="text-[0.82rem] text-[#555] hover:text-[#8b5cf6] transition-colors duration-200"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};
