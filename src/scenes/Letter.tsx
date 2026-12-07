import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { story } from "../config/story";
import { useSound } from "../components/Audio";
import { Lilies } from "../components/Lilies";
import { cinemaEase } from "../components/Reveal";

export function Letter() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const { duck } = useSound();
  return (
    <section id="carta" className="letter-scene scene-pad">
      <div className="letter-heading">
        <h2>
          Um “eu te amo”
          <br />
          não é <em>suficiente.</em>
        </h2>
        <p>Esta aqui, eu escrevi para você.</p>
      </div>
      <div className="letter-station">
        <div className={`envelope${open ? " opened" : ""}`}>
          <div className="envelope-flap" aria-hidden="true" />
          <div className="envelope-pocket" aria-hidden="true" />
          <button
            type="button"
            className="envelope-button"
            onClick={() => {
              if (open) duck(false);
              setOpen(!open);
            }}
            aria-expanded={open}
            aria-controls="personal-letter"
          >
            <span className="wax-seal" aria-hidden="true">10/12</span>
            <span className="envelope-action">
              {open ? "GUARDAR A CARTA" : "ABRIR A CARTA"}
            </span>
          </button>
        </div>
        <div id="personal-letter" className="letter-content">
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                className="letter-unfold"
                initial={reduced ? false : { height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.55, ease: cinemaEase }}
              >
                <article className="letter-paper">
                  <Lilies className="paper-lilies paper-lilies-top" />
                  <Lilies className="paper-lilies paper-lilies-bottom" />
                  <div className="letter-writing">
                    <p className="letter-greeting">{story.letter.greeting}</p>
                    {story.letter.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className="signature">{story.letter.signature}</p>
                    {story.voice && (
                      <div className="voice-note">
                        <span>NA MINHA VOZ</span>
                        <audio
                          src={story.voice}
                          controls
                          preload="none"
                          onPlay={() => duck(true)}
                          onPause={() => duck(false)}
                          onEnded={() => duck(false)}
                          onError={() => duck(false)}
                        />
                      </div>
                    )}
                  </div>
                </article>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
