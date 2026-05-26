import {
  faGithub,
  faLinkedin,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

// ─── Navigation ──────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { title: "About",    link: "#about" },
  { title: "Skills",   link: "#skills" },
  { title: "Projects", link: "#projects" },
  { title: "Contact",  link: "#contact" },
] as const;

// ─── Socials ──────────────────────────────────────────────────────────────────

export const SOCIALS: { name: string; icon: IconDefinition; link: string }[] = [
  { name: "GitHub",   icon: faGithub,   link: "https://github.com/JoyAfemije" },
  { name: "LinkedIn", icon: faLinkedin, link: "https://www.linkedin.com/in/joy-afemije-279126282/" },
  { name: "WhatsApp", icon: faWhatsapp, link: "https://wa.me/2348133888972" },
  { name: "Twitter",  icon: faXTwitter, link: "https://x.com/Joyafemije" },
];

// ─── Skill icon grids ─────────────────────────────────────────────────────────

export const SKILL_DATA = [
  { skill_name: "HTML5",        image: "html.png",       width: 80, height: 80 },
  { skill_name: "CSS3",         image: "css.png",        width: 80, height: 80 },
  { skill_name: "JavaScript",   image: "js.png",         width: 65, height: 65 },
  { skill_name: "TypeScript",   image: "ts.png",         width: 80, height: 80 },
  { skill_name: "React",        image: "react.png",      width: 80, height: 80 },
  { skill_name: "Tailwind CSS", image: "tailwind.png",   width: 80, height: 80 },
  { skill_name: "Next.js",      image: "next.png",       width: 80, height: 80 },
  { skill_name: "Node.js",      image: "node.png",       width: 80, height: 80 },
  { skill_name: "MongoDB",      image: "mongodb.png",    width: 40, height: 40 },
  { skill_name: "Firebase",     image: "firebase.png",   width: 55, height: 55 },
] as const;

export const FRONTEND_SKILL = [
  { skill_name: "HTML5",        image: "html.png",      width: 80, height: 80 },
  { skill_name: "CSS3",         image: "css.png",       width: 80, height: 80 },
  { skill_name: "JavaScript",   image: "js.png",        width: 65, height: 65 },
  { skill_name: "Tailwind CSS", image: "tailwind.png",  width: 80, height: 80 },
  { skill_name: "React",        image: "react.png",     width: 80, height: 80 },
  { skill_name: "Next.js",      image: "next.png",      width: 80, height: 80 },
] as const;

export const BACKEND_SKILL = [
  { skill_name: "Node.js",      image: "node.png",       width: 80, height: 80 },
  { skill_name: "Express.js",   image: "express.png",    width: 80, height: 80 },
  { skill_name: "MongoDB",      image: "mongodb.png",    width: 40, height: 40 },
  { skill_name: "Firebase",     image: "firebase.png",   width: 55, height: 55 },
  { skill_name: "PostgreSQL",   image: "postgresql.png", width: 70, height: 70 },
  { skill_name: "MySQL",        image: "mysql.png",      width: 70, height: 70 },
] as const;

export const FULLSTACK_SKILL = [
  { skill_name: "React Native", image: "reactnative.png", width: 70, height: 70 },
  { skill_name: "Docker",       image: "docker.png",      width: 70, height: 70 },
  { skill_name: "Figma",        image: "figma.png",       width: 50, height: 50 },
  { skill_name: "GraphQL",      image: "graphql.png",     width: 80, height: 80 },
] as const;

export const OTHER_SKILL = [
  { skill_name: "Go", image: "go.png", width: 60, height: 60 },
] as const;

// ─── Skill bars (percentage-based) ───────────────────────────────────────────

export const SKILL_BARS = [
  { name: "HTML5",      pct: 95 },
  { name: "CSS3",       pct: 90 },
  { name: "JavaScript", pct: 85 },
  { name: "React",      pct: 80 },
  { name: "Node.js",    pct: 70 },
  { name: "Firebase",   pct: 72 },
  { name: "MongoDB",    pct: 65 },
] as const;

// ─── Projects ─────────────────────────────────────────────────────────────────

export const PROJECTS = [
  {
    title: "TBII Dropshipping Platform",
    description:
      "Full-stack e-commerce platform with Stripe payments, Google Auth, live chat, email automation, and cPanel hosting.",
    image: "/projects/tbii.png",
    link: "https://tbii.ca",
    tags: ["HTML/CSS", "JavaScript", "PHP", "Stripe"],
    badge: "Featured",
    num: "01",
  },
  {
    title: "ArtisanHub Marketplace",
    description:
      "React SPA connecting local artisans with clients via location-based discovery, portfolio pages, and booking.",
    image: "/projects/artisanhub.png",
    link: "https://artisan-hub-zeta.vercel.app/",
    tags: ["React", "JavaScript", "Responsive"],
    badge: "",
    num: "02",
  },
  {
    title: "Momentum",
    description:
      "Habit & task tracker with real-time Firebase sync, streak gamification, and a mobile-first UI.",
    image: "/projects/momentum.png",
    link: "https://momentum-1cdx.vercel.app/",
    tags: ["React", "Vite", "Firebase", "Tailwind"],
    badge: "",
    num: "03",
  },
  {
    title: "Farmsphere",
    description:
      "Agri-tech marketplace for agricultural equipment, chemicals, pesticides, and farm supplies — full-stack with MongoDB & Render.",
    image: "/projects/farmsphere.png",
    link: "https://farm-sphere-pi.vercel.app/",
    tags: ["React", "MongoDB", "Tailwind", "Render"],
    badge: "",
    num: "04",
  },
  {
    title: "Resort & Spa",
    description:
      "Luxury hospitality website with online booking, automated confirmation emails, and responsive design.",
    image: "/projects/resort-spa.png",
    link: "https://resort-spa.vercel.app/",
    tags: ["HTML", "CSS", "JavaScript"],
    badge: "",
    num: "05",
  },
  {
    title: "Raigee Portfolio",
    description:
      "Personal portfolio with scroll animations, working contact form, Ntfy push notifications, and Google Analytics.",
    image: "/projects/raigee.png",
    link: "https://courageafemije.vercel.app/",
    tags: ["HTML", "CSS", "JavaScript"],
    badge: "",
    num: "06",
  },
] as const;

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const REVIEWS = [
  {
    text: "Etana is an exceptional web developer. Her attention to detail and commitment to quality is unmatched. She delivered a flawless product.",
    name: "Mr. Dami",
    role: "SQI Tutor · Software Engineer",
    initials: "MD",
  },
  {
    text: "Working with Etana was a fantastic experience. She delivered our project on time and consistently exceeded our expectations.",
    name: "Mr. Shola",
    role: "Startup Founder",
    initials: "MS",
  },
  {
    text: "I highly recommend Etana for any web development project. Her expertise and professionalism are absolutely top-notch.",
    name: "Emmanuel",
    role: "Frontend Developer",
    initials: "EM",
  },
] as const;

// ─── Footer ───────────────────────────────────────────────────────────────────

export const FOOTER_DATA: {
  title: string;
  data: { name: string; icon: IconDefinition | null; link: string }[];
}[] = [
  {
    title: "Quick Links",
    data: [
      { name: "Home",     icon: null, link: "#home" },
      { name: "About",    icon: null, link: "#about" },
      { name: "Projects", icon: null, link: "#projects" },
      { name: "Contact",  icon: null, link: "#contact" },
    ],
  },
  {
    title: "Social",
    data: [
      { name: "GitHub",      icon: faGithub,   link: "https://github.com/JoyAfemije" },
      { name: "LinkedIn",    icon: faLinkedin, link: "https://www.linkedin.com/in/joy-afemije-279126282/" },
      { name: "WhatsApp",    icon: faWhatsapp, link: "https://wa.me/2348133888972" },
      { name: "Twitter / X", icon: faXTwitter, link: "https://x.com/Joyafemije" },
    ],
  },
  {
    title: "Contact",
    data: [
      { name: "joyafemije@gmail.com", icon: faEnvelope,    link: "mailto:joyafemije@gmail.com" },
      { name: "+234 813 388 8972",    icon: faPhone,        link: "tel:+2348133888972" },
      { name: "Lagos, Nigeria",       icon: faLocationDot,  link: "#contact" },
    ],
  },
];

export const LINKS = {
  github:  "https://github.com/JoyAfemije",
  resume:  "#",
  email:   "mailto:joyafemije@gmail.com",
} as const;
