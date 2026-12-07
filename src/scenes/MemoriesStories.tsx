import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { story } from "../config/story";
import { Media } from "../components/Media";
import { cinemaEase } from "../components/Reveal";
function StoryPlayer({
  close,
  returnFocus,
}: {
  close: () => void;
  returnFocus: HTMLElement | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0),
    [paused, setPaused] = useState(Boolean(reduced)),
    [held, setHeld] = useState(false),
    [hidden, setHidden] = useState(document.hidden),
    [progress, setProgress] = useState(0),
    [duration, setDuration] = useState(7),
    [finished, setFinished] = useState(false);
  const [direction, setDirection] = useState(1);
  const pointer = useRef({ x: 0, y: 0, time: 0 });
  const item = story.memories[active];
  const advance = (step = 1) => {
    setHeld(false);
    setFinished(false);
    setProgress(0);
    setDuration(7);
    if (active + step >= story.memories.length) {
      setFinished(true);
      setPaused(true);
      setProgress(1);
      return;
    }
    setDirection(step > 0 ? 1 : -1);
    setActive(Math.max(0, active + step));
  };
  const blocked = paused || held || hidden || finished;
  useEffect(() => {
    const element = dialog.current,
      overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    const visibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      element?.close();
      document.body.style.overflow = overflow;
      document.removeEventListener("visibilitychange", visibility);
      returnFocus?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    if (blocked) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const delta = (now - last) / (duration * 1000);
      last = now;
      setProgress((value) => Math.min(1, value + delta));
    }, 80);
    return () => window.clearInterval(id);
  }, [active, blocked, duration]);
  useEffect(() => {
    if (progress >= 1 && !finished) {
      if (active === story.memories.length - 1) {
        setFinished(true);
        setPaused(true);
      } else {
        setDirection(1);
        setActive(active + 1);
        setProgress(0);
        setDuration(7);
      }
    }
  }, [progress, active, finished]);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (blocked) element.pause();
    else void element.play().catch(() => setPaused(true));
  }, [active, blocked]);
  return (
    <dialog
      ref={dialog}
      className={"stories-player story-color-" + (active % 5)}
      aria-label="Retrospectiva de nós"
      onCancel={close}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          advance();
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          advance(-1);
        }
        if (event.key === " " && event.target === dialog.current) {
          event.preventDefault();
          setPaused(!paused);
        }
      }}
    >
      <svg className="story-filters" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="story-cool-tone" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.96 0 0 0 0  0 1 0 0 0  0 0 1.045 0 0.005  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
      <div className="stories-progress" aria-label="Escolher fotografia">
        {story.memories.map((_, i) => (
          <button
            key={i}
            aria-label={"Ver fotografia " + (i + 1)}
            aria-current={i === active ? "step" : undefined}
            onClick={() => {
              setDirection(i >= active ? 1 : -1);
              setActive(i);
              setProgress(0);
              setDuration(7);
              setFinished(false);
            }}
          >
            <span
              style={{
                transform:
                  "scaleX(" +
                  (i < active ? 1 : i === active ? progress : 0) +
                  ")",
              }}
            />
          </button>
        ))}
      </div>
      <div className="stories-top">
        <span>Um pedacinho de nós.</span>
        <div>
          <button
            aria-label={
              paused ? "Continuar retrospectiva" : "Pausar retrospectiva"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? "CONTINUAR" : "PAUSAR"}
          </button>
          <button aria-label="Fechar retrospectiva" onClick={close}>
            FECHAR ×
          </button>
        </div>
      </div>
      <div className="stories-stage">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.button
            key={active}
            className={"story-canvas story-layout-" + (active % 3)}
            aria-label="Passar fotografia, ou segurar para pausar"
            custom={direction}
            variants={{
              enter: (direction: number) => ({
                opacity: 0,
                x: reduced ? 0 : direction * 76,
                rotate: reduced ? 0 : direction * 3,
                scale: reduced ? 1 : 0.96,
              }),
              center: {
                opacity: 1,
                x: 0,
                rotate: 0,
                scale: 1,
                transition: { duration: reduced ? 0 : 0.34, ease: cinemaEase },
              },
              exit: (direction: number) => ({
                opacity: 0,
                x: reduced ? 0 : direction * -105,
                rotate: reduced ? 0 : direction * -4,
                scale: reduced ? 1 : 0.96,
                transition: { duration: reduced ? 0 : 0.19, ease: cinemaEase },
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            onPointerDown={(event) => {
              pointer.current = {
                x: event.clientX,
                y: event.clientY,
                time: performance.now(),
              };
              setHeld(true);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerUp={(event) => {
              setHeld(false);
              const dx = event.clientX - pointer.current.x,
                dy = event.clientY - pointer.current.y;
              if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx)) return;
              if (Math.abs(dx) > 35) {
                advance(dx < 0 ? 1 : -1);
                return;
              }
              if (performance.now() - pointer.current.time > 250) return;
              const rect = event.currentTarget.getBoundingClientRect();
              advance(event.clientX - rect.left < rect.width * 0.3 ? -1 : 1);
            }}
            onPointerCancel={() => setHeld(false)}
            onClick={(event) => {
              if (event.detail === 0) advance();
            }}
          >
            <div className={item.coolTone ? "story-visual story-visual--cool" : "story-visual"}>
              {item.kind === "video" && item.src ? (
                <video
                  ref={video}
                  key={item.src}
                  src={item.src}
                  poster={item.poster}
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(event) => {
                    const element = event.currentTarget;
                    setDuration(
                      Number.isFinite(element.duration)
                        ? Math.max(1, Math.min(30, element.duration))
                        : 7,
                    );
                    // The entering slide mounts after the previous slide exits.
                    // Start here as well as in the pause-state effect.
                    if (!blocked)
                      void element.play().catch(() => setPaused(true));
                  }}
                  onEnded={() => advance()}
                  onError={() => setDuration(7)}
                  aria-label={item.alt}
                />
              ) : (
                <Media
                  item={item}
                  index={String(active + 1).padStart(2, "0")}
                />
              )}
            </div>
          </motion.button>
        </AnimatePresence>
      </div>
      {finished && (
        <div className="stories-finished">
          <p>Mais em breve…</p>
          <button
            onClick={() => {
              setDirection(-1);
              setActive(0);
              setFinished(false);
              setProgress(0);
              setDuration(7);
              setPaused(Boolean(reduced));
            }}
          >
            VER DE NOVO ↗
          </button>
        </div>
      )}
      <div className="stories-bottom">
        <button aria-label="Fotografia anterior" onClick={() => advance(-1)}>
          ←
        </button>
        <span>
          {held
            ? "NO SEU TEMPO."
            : paused
              ? "TOQUE EM CONTINUAR QUANDO QUISER"
              : "TOQUE PARA PASSAR · SEGURE PARA FICAR"}
        </span>
        <button aria-label="Próxima fotografia" onClick={() => advance()}>
          →
        </button>
      </div>
    </dialog>
  );
}
export function MemoriesStories() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  return (
    <section className="memories-replay scene-pad">
      <div className="memories-copy">
        <h2>
          Se eu pudesse
          <br />
          voltar no tempo...
        </h2>
        <p>Viveria tudo com você de novo.</p>
        <button
          className="replay-launch"
          onClick={(event) => {
            trigger.current = event.currentTarget;
            setOpen(true);
          }}
        >
          <span>REVIVER NOSSAS MEMÓRIAS</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="replay-preview" aria-hidden="true">
        {[...story.memories.slice(0, 2), story.memoriesCover].map((item, i) => (
          <div key={item.src} className={"replay-preview-photo preview-" + i}>
            <Media
              item={item}
              index={String(i + 1).padStart(2, "0")}
              ambient={item.kind === "video"}
            />
          </div>
        ))}
      </div>
      {open && (
        <StoryPlayer
          close={() => setOpen(false)}
          returnFocus={trigger.current}
        />
      )}
    </section>
  );
}
