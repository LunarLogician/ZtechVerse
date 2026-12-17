"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/{}[]";

/**
 * "Decrypts" text into place: unrevealed characters cycle through random
 * glyphs, then lock in from left to right. Renders the real text on the
 * server (good for SEO) and respects prefers-reduced-motion.
 */
export default function ScrambleText({
  text,
  as: Tag = "span",
  className = "",
  duration = 1000,
  replayOnHover = true,
}) {
  const [output, setOutput] = useState(text);
  const frame = useRef(0);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const revealed = Math.floor(progress * text.length);
      setOutput(
        text
          .split("")
          .map((ch, i) =>
            ch === " " || i < revealed
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join("")
      );
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    run();
    return () => cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <Tag
      className={className}
      aria-label={text}
      onMouseEnter={replayOnHover ? run : undefined}
    >
      <span aria-hidden="true">{output}</span>
    </Tag>
  );
}

