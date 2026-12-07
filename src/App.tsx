import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { story } from "./config/story";
import { AudioProvider, useSound } from "./components/Audio";
import { MemoriesStories } from "./scenes/MemoriesStories";
import { Letter } from "./scenes/Letter";
import { Age } from "./scenes/Age";
import { OurWay } from "./scenes/OurWay";
import { LoveNotes } from "./scenes/LoveNotes";
import { Reveal, cinemaEase } from "./components/Reveal";
import { SceneTransition } from "./components/SceneTransition";
import { useCinematicScroll } from "./hooks/useCinematicScroll";

function Prologue({ start }: { start: () => void }) {
  const sound = useSound();
  const reduced = useReducedMotion();
  return (
    <section className="prologue prologue-simple" aria-label="Prólogo">
      <div className="prologue-copy">
        {[
          "Entre tantas pessoas...",
          "Entre tantos caminhos...",
          "A vida me trouxe você.",
        ].map((line, index, lines) => {
          const last = index === lines.length - 1;
          return (
            <motion.p
              key={line}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: reduced || last ? 1 : [0, 1, 1, 0] }}
              transition={
                reduced
                  ? { duration: 0 }
                  : last
                    ? { delay: index * 2.6, duration: 1.25, ease: "easeOut" }
                    : {
                        delay: index * 2.6,
                        duration: 2.6,
                        times: [0, 0.34, 0.76, 1],
                        ease: "easeInOut",
                      }
              }
            >
              {line}
            </motion.p>
          );
        })}
      </div>
      <button
        className="start-button"
        onClick={() => {
          sound.start();
          start();
        }}
      >
        <span>COMEÇAR</span>
        <span aria-hidden="true">↗</span>
      </button>
    </section>
  );
}
function Experience() {
  const [started, setStarted] = useState(false);
  const [after, setAfter] = useState(false);
  const [ready, setReady] = useState(false);
  const credits = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  useCinematicScroll(ready);
  useEffect(() => {
    if (!started || !credits.current) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting)
          timer = window.setTimeout(() => setAfter(true), reduced ? 0 : 3200);
        else window.clearTimeout(timer);
      },
      { threshold: 0.35 },
    );
    observer.observe(credits.current);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [started, reduced, ready]);
  useEffect(() => {
    if (started) {
      window.scrollTo(0, 0);
      title.current?.focus({ preventScroll: true });
    }
  }, [started]);
  return (
    <AnimatePresence mode="wait" initial={false}>
      {!started ? (
        <motion.div
          key="prologue"
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: cinemaEase }}
        >
          <Prologue start={() => setStarted(true)} />
        </motion.div>
      ) : (
        <motion.div
          key="experience"
          className="experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: cinemaEase }}
          onAnimationComplete={() => {
            title.current?.focus({ preventScroll: true });
            setReady(true);
          }}
        >
          <header className="site-header">
            <a
              className="wordmark"
              href="#inicio"
              aria-label="Voltar ao início"
            >
              10/12
            </a>

            <a href="#carta">
              PARA VOCÊ <span aria-hidden="true">↗</span>
            </a>
          </header>
          <main>
            <SceneTransition exitOnly>
              <section id="inicio" className="hero">
                <div className="hero-photo" aria-hidden="true">
                  <div className="hero-mosaic">
                    {story.openingPhotos.map((src) => (
                      <span className="hero-tile" key={src}>
                        <img src={src} alt="" decoding="async" />
                      </span>
                    ))}
                  </div>
                </div>
                <motion.div
                  className="hero-title"
                  initial={
                    reduced
                      ? false
                      : {
                          opacity: 0,
                          transform: "translateY(18px)",
                        }
                  }
                  animate={{
                    opacity: 1,
                    transform: "translateY(0px)",
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.72,
                    delay: reduced ? 0 : 0.1,
                    ease: cinemaEase,
                  }}
                >
                  <h1 ref={title} tabIndex={-1}>
                    Hoje, o mundo
                    <br />
                    celebra <em>você.</em>
                  </h1>
                  <p>E eu celebro a sorte de ter você no meu.</p>
                </motion.div>
                <a
                  className="hero-discover"
                  href="#nosso-jeito"
                  aria-label="Explorar a experiência"
                >
                  ↓
                </a>
              </section>
            </SceneTransition>
            <SceneTransition>
              <OurWay />
            </SceneTransition>
            <SceneTransition fadeContent={false}>
              <MemoriesStories />
            </SceneTransition>
            <SceneTransition>
              <LoveNotes />
            </SceneTransition>
            <SceneTransition>
              <Reveal>
                <Letter />
              </Reveal>
            </SceneTransition>
            <SceneTransition>
              <Reveal>
                <Age />
              </Reveal>
            </SceneTransition>
            <SceneTransition closing>
              <section className="ending">
                <Reveal className="ending-copy">
                  <p>
                    Que a vida seja tão bonita com você quanto você tornou a
                    minha. Que nunca te faltem motivos para sorrir, sonhos para
                    realizar e amor para sentir.
                  </p>
                  <h2>
                    Feliz aniversário,
                    <br />
                    <em>meu amor.</em>
                  </h2>
                </Reveal>
              </section>
            </SceneTransition>
            <SceneTransition closing>
              <footer ref={credits} className="credits">
                <span className="end-word">
                  fim<span>?</span>
                </span>
                <dl>
                  <div>
                    <dt>UM FILME DE</dt>
                    <dd>{story.credits.direction}</dd>
                  </div>
                  <div>
                    <dt>COM</dt>
                    <dd>{story.credits.starring}</dd>
                  </div>
                </dl>
                <div
                  className={`post-credits ${after ? "visible" : ""}`}
                  aria-hidden={!after}
                >
                  <p>Achou que tinha acabado?</p>
                  <h3>
                    Ainda temos uma vida
                    <br />
                    inteira pela frente.
                  </h3>
                </div>
                <a className="replay" href="#inicio">
                  VOLTAR AO COMEÇO <span aria-hidden="true">↑</span>
                </a>
                <div className="footer-line">
                  <span>FEITO COM TEMPO. E COM AMOR.</span>
                  <span>CONTINUA.</span>
                </div>
              </footer>
            </SceneTransition>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <Experience />
      </AudioProvider>
    </MotionConfig>
  );
}
