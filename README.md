# aniket.dev

The portfolio of Aniket Padyal, a frontend developer in Mumbai.

**Live site:** https://aniketdev-psi.vercel.app

![aniket.dev: Aniket Padyal, Frontend Developer, Mumbai](./public/link-preview.jpg)

## What's inside

**Home**
- A short opening each time the page loads: the name comes into focus, then becomes the logo
- An intro card that settles from a full photo cover into a finished card
- Then, Now, Next: a short story that changes as you scroll
- A wireframe that turns into a finished website
- Expertise, shown with small moving examples
- Journey, a dot that follows a curved line from one job to the next
- Selected work, as full screens that stack on top of each other

**What I Build** lists each project with a link to the live site.

**Get In Touch** has an email link, a copy button, the current time in Mumbai, GitHub and LinkedIn.

The whole site has a light and a dark mode, works on phones, tablets and desktops, and turns scroll animations off for visitors who prefer reduced motion.

## Built with

- [React](https://react.dev/) and [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [GSAP](https://gsap.com/) with ScrollTrigger, for the animations
- [Lenis](https://lenis.darkroom.engineering/), for smooth scrolling
- [Vite](https://vite.dev/), hosted on [Vercel](https://vercel.com/)

## Run it on your computer

You need [Node.js](https://nodejs.org/) 20.19 or newer in version 20, or 22.12 or newer.

```bash
git clone https://github.com/aniket-padyal/Smooth-Portfolio.git
cd Smooth-Portfolio
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site while you work on it |
| `npm run build` | Builds the final site into `dist` |
| `npm run preview` | Shows the built site |
| `npm run lint` | Checks the code for mistakes |

## Where things are

```
public/              Tab icon and link preview picture
src/
├── components/      Page sections and shared parts
├── data/            Text, links and projects (constant.js)
├── images/          Photo and project screenshots
├── pages/           Home, What I Build, Get In Touch
├── scrollEffects/   Smooth scrolling and the cursor dot
└── index.css        Colors and fonts for both modes
```

To change text or add a project, edit `src/data/constant.js`.

## Contact

[GitHub](https://github.com/aniket-padyal) · [LinkedIn](https://www.linkedin.com/in/aniket-padyal-354653308/) · [Get In Touch](https://aniketdev-psi.vercel.app/get-in-touch)
