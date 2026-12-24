import { useEffect, useState } from "react";

interface TypewriterProps {
  phrases: string[];
  /** Milliseconds per character while typing. */
  typeSpeed?: number;
  /** Milliseconds to hold a completed phrase. */
  deleteSpeed?: number;
  pause?: number;
  className?: string;
}

/**
 * Cycles through phrases with a typewriter effect and a blinking caret.
 * Respects prefers-reduced-motion by showing the first phrase statically.
 */
export function Typewriter({
  phrases,
  typeSpeed = 70,
  deleteSpeed = 40,
  pause = 1600,
  className = "",
}: TypewriterProps) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || phrases.length === 0) {
      setText(phrases[0] ?? "");
      return;
    }

    const current = phrases[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
      } else {
        setDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex, phrases, typeSpeed, deleteSpeed, pause]);

  return (
    <span className={className}>
      {text}
      <span className="caret" aria-hidden="true">&nbsp;</span>
    </span>
  );
}

export default Typewriter;