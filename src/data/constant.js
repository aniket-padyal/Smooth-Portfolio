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

// Intro card: used for both the cover and the finished card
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

// Work journey, oldest job first. To add a new job, add a line at the end.
// The line on the page makes room by itself; up to four jobs fit on desktop
const journey = [
  { type: "Intern", title: "Junior Software Engineer-Trainee", firm: "Damacloid Technologies Pvt Ltd", date: "Oct 2026" },
  { type: "Full time", title: "Junior Software Engineer", firm: "Damacloid Technologies Pvt Ltd", date: "Jan 2027" },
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

export{ expertise, navLinks, contact, developer, story, journey, projects };