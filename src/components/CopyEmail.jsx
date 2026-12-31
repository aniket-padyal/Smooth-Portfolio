import { useEffect, useState } from "react";
import { contact } from "../data/constant";

const LABELS = { idle: "Copy email", copied: "Copied", failed: "Couldn't copy" };

const CopyEmail = () => {
  const [status, setStatus] = useState("idle");

  // The button goes back to normal after two seconds
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus("copied");
    } catch {
      setStatus("failed"); // the browser blocked it; the email link still works
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="min-w-36 cursor-pointer rounded-full border border-line px-6 py-2.5 text-base transition-colors hover:border-ink"
    >
      <span aria-live="polite" className="flex items-center justify-center gap-2">
        {status === "copied" && (
          // The tick draws itself: its line starts hidden and slides into view
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" strokeWidth="1.75" className="size-4 stroke-accent">
            <path
              d="M2.5 8.5L6 12L13.5 4"
              pathLength="1"
              strokeDasharray="1"
              className="transition-[stroke-dashoffset] duration-400 ease-out [stroke-dashoffset:0] motion-safe:starting:[stroke-dashoffset:1] motion-reduce:transition-none"
            />
          </svg>
        )}
        {LABELS[status]}
      </span>
    </button>
  );
};

export default CopyEmail;
