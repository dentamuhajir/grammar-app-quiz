import { useEffect, useRef, useState } from "react";

export function useMobileDock(desktop: boolean, routeKey: string) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(false);
    if (desktop) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const reveal = () => {
      clearTimeout(timer);
      setHidden(false);
    };
    const onScroll = (event: Event) => {
      // Dialogs have their own scrolling; keep navigation outside that flow.
      if (typeof Element !== "undefined" && event.target instanceof Element && event.target.closest('[role="dialog"], dialog')) return;
      if (document.activeElement?.matches(":focus-visible") && ref.current?.contains(document.activeElement)) return;
      setHidden(true);
      clearTimeout(timer);
      timer = setTimeout(() => setHidden(false), 650);
    };
    // Capture also observes scrolling within the mobile reading/library panes.
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    const nav = ref.current;
    nav?.addEventListener("focusin", reveal);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      nav?.removeEventListener("focusin", reveal);
      clearTimeout(timer);
    };
  }, [desktop, routeKey]);

  return { ref, hidden: !desktop && hidden };
}
