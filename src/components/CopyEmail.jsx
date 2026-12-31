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
      <span aria-live="polite">{LABELS[status]}</span>
    </button>
  );
};

export default CopyEmail;
