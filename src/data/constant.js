import jewellery from "../images/jewellery.webp";
import macOS from "../images/macos.webp";
import maestrino from "../images/maestrino.webp";
import aniket from "../images/aniket-intro.webp";

const expertise = [
  {
    id: "interface",
    heading: "Interface Engineering",
    skills: ["React", "Tailwind CSS", "Responsive Design"],
  },
  {
    id: "motion",
    heading: "Motion & Interaction",
    skills: ["GSAP", "ScrollTrigger", "Scroll Animations", "Micro-interactions"],
  },
  {
    id: "learning",
    heading: "Growing Into Full-Stack",
    skills: ["TypeScript", "Python", "Flask", "SQL", "REST APIs"],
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
  links: [
    { label: "GitHub", href: "https://github.com/aniket-padyal" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aniket-padyal-354653308/" },
  ],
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