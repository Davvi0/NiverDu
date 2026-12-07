import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function useCinematicScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const desktop = window.matchMedia(
      "(min-width: 768px) and (hover: hover) and (pointer: fine)",
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;

    const configure = () => {
      scroll?.destroy();
      scroll = undefined;
      if (!desktop.matches || reduced.matches) return;

      scroll = new Lenis({
        autoRaf: true,
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        stopInertiaOnNavigate: true,
        prevent: (element) =>
          document.body.style.overflow === "hidden" ||
          element.closest("dialog, [data-lenis-prevent]") !== null,
      });
    };

    function followAnchor(event: MouseEvent) {
      if (
        !scroll || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        !(event.target instanceof Element)
      ) return;

      const hash = event.target.closest("a")?.getAttribute("href");
      if (!hash?.startsWith("#")) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      scroll.scrollTo(target);
    }

    desktop.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    document.addEventListener("click", followAnchor);
    configure();

    return () => {
      scroll?.destroy();
      desktop.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
      document.removeEventListener("click", followAnchor);
    };
  }, [enabled]);
}
