import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { story } from "../config/story";
import { Reveal, cinemaEase } from "../components/Reveal";
export function LoveNotes() {
  const [opened, setOpened] = useState<number[]>([]);
  const reduced = useReducedMotion();
  return (
    <section className="love-scene scene-pad">
      <Reveal className="love-heading">
        <h2>Tantas razões para amar você.</h2>
        <p className="notes-invitation">
          Algumas coisas que talvez eu não te diga tanto quanto deveria.
        </p>
      </Reveal>
      <div className="love-reading">
        <div className="love-notes">
          {story.declarations.map((text, i) => {
            const open = opened.includes(i);
            return (
              <div className={"love-note " + (open ? "is-open" : "")} key={text}>
                <button
                  aria-expanded={open}
                  aria-controls={"love-note-" + i}
                  onClick={() =>
                    setOpened((current) =>
                      open ? current.filter((n) => n !== i) : [...current, i],
                    )
                  }
                >
                  <span className="note-number">0{i + 1}</span>
                  <span>{story.declarationTitles[i]}</span>
                  <span className="note-toggle" aria-hidden="true">
                    {open ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={"love-note-" + i}
                      initial={{ height: reduced ? "auto" : 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: reduced ? "auto" : 0, opacity: 0 }}
                      transition={{
                        duration: reduced ? 0 : 0.4,
                        ease: cinemaEase,
                      }}
                    >
                      <p>{text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <p className="love-footnote">E mesmo assim, ainda me faltam palavras.</p>
        <span className="notes-progress" aria-live="polite">
          {opened.length} de {story.declarations.length} pequenos motivos
          revelados
        </span>
      </div>
    </section>
  );
}
