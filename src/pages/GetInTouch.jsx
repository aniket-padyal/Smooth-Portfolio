import { contact } from "../data/constant";

// Starter page: the full contact page comes in Step 8
const GetInTouch = () => (
  <section className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-6 py-36">
    <h1 className="text-6xl md:text-8xl">Get In Touch</h1>
    <a
      href={`mailto:${contact.email}`}
      className="mt-10 w-fit break-all text-xl underline decoration-line underline-offset-8 transition-colors hover:text-accent md:text-2xl"
    >
      {contact.email}
    </a>
  </section>
);

export default GetInTouch;
