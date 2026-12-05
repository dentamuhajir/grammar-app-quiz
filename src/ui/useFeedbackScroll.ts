import { useCallback, useEffect, useRef, useState } from "react";

/** Scroll after a submitted result renders, including repeated wrong attempts. */
export function useFeedbackScroll() {
  const feedbackRef = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const scrollToFeedback = useCallback(() => setAttempt(value => value + 1), []);

  useEffect(() => {
    if (!attempt) return;
    let cancelled = false;
    requestAnimationFrame(() => {
      if (cancelled) return;
      feedbackRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    });
    return () => { cancelled = true; };
  }, [attempt]);

  return { feedbackRef, scrollToFeedback };
}
