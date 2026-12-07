import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

function SceneLight({
  closing,
  entrance,
}: {
  closing: boolean;
  entrance: MotionValue<number>;
}) {
  const shade = useTransform(entrance, [0, 0.18, 1], [0, 0.8, 0]);
  const light = useTransform(entrance, [0, 0.25, 0.85], [0, 0.7, 0]);
  const sweep = useTransform(entrance, [0, 1], ["-45%", "65%"]);

  return (
    <div aria-hidden="true" className={`scene-light${closing ? " scene-light--closing" : ""}`}>
      <motion.div className="scene-light-shade" style={{ opacity: shade }} />
      {!closing && (
        <motion.div
          className="scene-light-sweep"
          style={{ opacity: light, y: sweep }}
        />
      )}
    </div>
  );
}

export function SceneTransition({
  children,
  closing = false,
  exitOnly = false,
  fadeContent = true,
}: {
  children: ReactNode;
  closing?: boolean;
  exitOnly?: boolean;
  fadeContent?: boolean;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: entrance } = useScroll({
    target: scene,
    offset: ["start 104%", "start 58%"],
  });
  const { scrollYProgress: exit } = useScroll({
    target: scene,
    offset: ["end 46%", "end 9%"],
  });
  const opacity = useTransform(() => {
    const incoming = exitOnly ? 1 : 0.28 + entrance.get() * 0.72;
    return incoming * (1 - exit.get() * 0.64);
  });
  const y = useTransform(() => {
    const incoming = exitOnly ? 0 : (1 - entrance.get()) * 34;
    return incoming - exit.get() * 20;
  });

  return (
    <div ref={scene} className="scene-transition">
      <motion.div
        className="scene-transition-content"
        style={reduced ? undefined : { opacity: fadeContent ? opacity : undefined, y }}
      >
        {children}
        {!reduced && !exitOnly && (
          <SceneLight closing={closing} entrance={entrance} />
        )}
      </motion.div>
    </div>
  );
}
