import CopyEmail from "../components/CopyEmail";
import MumbaiTime from "../components/MumbaiTime";
import { contact } from "../data/constant";

// Together with the thin footer (5rem) this fills one screen
const GetInTouch = () => (
  <section className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl flex-col justify-center px-6 pb-14 pt-28 md:px-16">
    <h1 className="text-title md:text-8xl sideways:text-title">Get In Touch</h1>

    <div className="mt-12 flex flex-col gap-12 md:mt-20 sideways:mt-8 sideways:gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className="font-body text-base tracking-normal text-muted">Email</h2>
        <a
          href={`mailto:${contact.email}`}
          className="draw-line mt-3 block w-fit whitespace-nowrap font-heading text-[min(8.8vw,4.5rem)] leading-tight tracking-[-0.02em] [--line-bottom:-0.125rem] before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-[''] sideways:text-5xl lg:max-xl:text-6xl"
        >
          {contact.email}
        </a>
        <div className="mt-6">
          <CopyEmail />
        </div>
      </div>

      <div className="flex flex-col gap-12 md:flex-row md:gap-24 lg:gap-18 lg:text-right">
        <MumbaiTime />
        <div>
          <h2 className="font-body text-base tracking-normal text-muted">Elsewhere</h2>
          <ul className="mt-2">
            {contact.links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="draw-line inline-block py-1.5 phone:py-2.25 phone:[--line-bottom:0.5rem]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default GetInTouch;
