import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { story } from "../config/story";
import { Media } from "../components/Media";
import { Reveal, cinemaEase } from "../components/Reveal";
export function OurWay() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const items = story.ourWay;
  const select = (next: number) => {
    const nextIndex = (next + items.length) % items.length;
    if (nextIndex === active) return;
    setDirection(next > active ? 1 : -1);
    setActive(nextIndex);
  };
  const item = items[active];
  return (
    <section
      id="nosso-jeito"
      className={"our-way scene-pad atmosphere-" + active}
    >
      <Reveal className="our-way-heading">
        <h2>
          O que faz a gente
          <br />
          ser <em>nós.</em>
        </h2>
        <p>Tem coisas que só fazem sentido com você.</p>
      </Reveal>
      <div className="our-way-composition">
        <div className="photo-stack" aria-label="Fotografias do nosso jeito">
          <div className="stack-sheet stack-sheet-back" aria-hidden="true" />
          <div className="stack-sheet stack-sheet-middle" aria-hidden="true" />
          <AnimatePresence initial={false} custom={direction}>
            <motion.figure
              key={active}
              className="stack-front"
              variants={{
                behind: { scale: 0.94, rotate: 4, x: 12, y: 6, zIndex: 1 },
                front: {
                  scale: 1,
                  rotate: -2,
                  x: 0,
                  y: 0,
                  zIndex: 2,
                  transition: { duration: reduced ? 0 : 0.42, ease: cinemaEase },
                },
                discard: (direction: number) => ({
                  x: reduced ? 0 : direction * -250,
                  y: reduced ? 0 : -34,
                  rotate: reduced ? 0 : direction * -17,
                  opacity: reduced ? 0 : [1, 1, 0],
                  zIndex: 3,
                  pointerEvents: "none",
                  transition: {
                    duration: reduced ? 0 : 0.46,
                    ease: cinemaEase,
                    opacity: { times: [0, 0.5, 1] },
                    zIndex: { duration: 0 },
                  },
                }),
              }}
              initial={reduced ? false : "behind"}
              animate="front"
              exit="discard"
              drag={reduced ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.55}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                const swipe =
                  Math.abs(info.offset.x) > 45
                    ? info.offset.x
                    : Math.abs(info.offset.x) > 12 &&
                        Math.abs(info.velocity.x) > 400
                      ? info.velocity.x
                      : 0;
                if (swipe) select(active + (swipe < 0 ? 1 : -1));
              }}
            >
              <div className="stack-photo">
                <Media item={item.photo} />
              </div>
            </motion.figure>
          </AnimatePresence>
          <p className="stack-instruction">
            {reduced ? "ESCOLHA UMA PALAVRA" : "ARRASTE A FOTO OU ESCOLHA UMA PALAVRA"}
          </p>
        </div>
        <div className="our-way-words">
          <div
            className="way-options"
            role="group"
            aria-label="Explore o nosso jeito"
          >
            {items.map((option, index) => (
              <button
                key={option.title}
                aria-pressed={active === index}
                onClick={() => select(index)}
              >
                <span>{option.title}</span>
                <span className="way-arrow" aria-hidden="true">
                  ↗
                </span>
                {active === index && (
                  <motion.span
                    className="way-underline"
                    layoutId="way-underline"
                    transition={{
                      duration: reduced ? 0 : 0.4,
                      ease: cinemaEase,
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="way-description" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                initial={{
                  opacity: 0,
                  transform: reduced ? "none" : "translateY(12px)",
                }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.3 }}
              >
                {item.text}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="way-pagination">
            <button
              aria-label="Fotografia anterior do nosso jeito"
              onClick={() => select(active - 1)}
            >
              ←
            </button>
            <span>
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              aria-label="Próxima fotografia do nosso jeito"
              onClick={() => select(active + 1)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
