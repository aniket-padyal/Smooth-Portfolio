import jewellery from "../images/Ani-Jewellery.png";
import macOS from "../images/MacOS-Portfolio.png";
import maestrino from "../images/maestrino.png"
import aniket from "../images/aniket-intro.webp";

const expertise = [
  {
    order: "01",
    heading: "Interface Engineering",
    info: "I build component-driven interfaces in React and TypeScript, with type safety and clean structure so the code stays easy to grow. Tailwind keeps the styling consistent, fast to ship, and responsive on every screen.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Responsive Design"],
  },
  {
    order: "02",
    heading: "Motion & Interaction",
    info: "I turn static pages into experiences that move with the user. Scroll-driven reveals, timeline choreography, and micro-interactions built with GSAP, timed so they feel deliberate rather than decorative.",
    skills: ["GSAP", "ScrollTrigger", "Scroll Animations", "Micro-interactions"],
  },
  {
    order: "03",
    heading: "Full-Stack Foundations",
    info: "Frontend is my craft, but I understand what's behind it. I can wire up APIs, shape data with SQL, and build lightweight backends in Flask, so I can build features end to end without friction.",
    skills: ["Python", "Flask", "SQL", "REST APIs"],
  },
];

const skills = [
  { label: "Next", style: "bg-white text-black" },
  { label: "React", style: "bg-neutral-800 text-white" },
  { label: "Tailwind", style: "text-white" },
  { label: "GSAP", style: "bg-neutral-800 text-white" },
]

// Intro card: used for both the code view and the finished card
const developer = {
  name: "Aniket Padyal",
  role: "Frontend Developer",
  city: "Mumbai",
  photo: aniket,
};

// Scroll text: Then, Now, Next
const story = [
  { word: "Then", text: "I built a strong background in visual design." },
  {
    word: "Now",
    text: "I combine it with modern frontend development, turning wireframes into clean, interactive and responsive web products.",
  },
  {
    word: "Next",
    text: "I want to keep designing and building performance-driven digital experiences.",
  },
];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "What I Build", to: "/what-i-build" },
  { label: "Get In Touch", to: "/get-in-touch" },
];

const contact = {
  email: "aniketpadyal07@gmail.com",
};

const projects = [
  {
    id: "01",
    title: "Imitation Jewellery Store",
    tag: "E-commerce · React · GSAP",
    image: jewellery,
    link: "https://pand-bjewels.vercel.app",
  },
  {
    id: "02",
    title: "Maestrino",
    tag: "Next · Tailwind · GSAP · Supabase",
    image: maestrino,
    link: "https://half-time.vercel.app/",
  },
  {
    id: "03",
    title: "MacOS like portfolio",
    tag: "React · GSAP",
    image: macOS,
    link: "https://mac-os-portfolio-rho.vercel.app/",
  },
];

export{ expertise, skills, navLinks, contact, developer, story, projects };