import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { story } from "../config/story";
const SoundContext = createContext({
  start: () => {},
  duck: (_value: boolean) => {},
});
export const useSound = () => useContext(SoundContext);
export function AudioProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const context = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const frame = useRef(0);
  const requested = useRef(false);
  const [error, setError] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [playing, setPlaying] = useState(false);
  function fade(target: number, seconds: number) {
    if (gain.current && context.current) {
      const parameter = gain.current.gain;
      const time = context.current.currentTime;
      if (typeof parameter.cancelAndHoldAtTime === "function")
        parameter.cancelAndHoldAtTime(time);
      else {
        parameter.cancelScheduledValues(time);
        parameter.setValueAtTime(parameter.value, time);
      }
      parameter.linearRampToValueAtTime(target, time + seconds);
      return;
    }
    cancelAnimationFrame(frame.current);
    const element = audio.current;
    if (!element) return;
    const from = element.volume,
      begin = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - begin) / (seconds * 1000), 1);
      element.volume = from + (target - from) * progress;
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }
  function start() {
    requested.current = true;
    const element = audio.current;
    if (!story.soundtrack || !element) return;
    try {
      if (!context.current) {
        context.current = new window.AudioContext();
        gain.current = context.current.createGain();
        gain.current.gain.value = 0;
        context.current.createMediaElementSource(element).connect(gain.current);
        gain.current.connect(context.current.destination);
      }
      void context.current.resume().catch(() => {});
    } catch {
      element.volume = 0;
    }
    // Both calls stay inside the original user gesture, including on iOS.
    void element
      .play()
      .then(() => {
        setError(false);
        fade(0.55, 8);
      })
      .catch(() => setError(true));
  }
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
    },
    [],
  );
  return (
    <SoundContext.Provider
      value={{
        start,
        duck: (value) => fade(value ? 0.08 : 0.55, value ? 0.7 : 2.5),
      }}
    >
      {children}
      <audio
        ref={audio}
        src={story.soundtrack || undefined}
        loop
        preload="none"
        data-soundtrack
        onPlaying={() => {
          setHasPlayed(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onWaiting={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          if (requested.current && story.soundtrack) setError(true);
        }}
      />
      {hasPlayed && !error && (
        <div className="soundtrack-badge" data-playing={playing}>
          <span className="soundtrack-disc" aria-hidden="true">
            <img src={story.soundtrackCover} alt="" />
          </span>
          <span>{story.soundtrackTitle}</span>
        </div>
      )}
      {error && (
        <p className="audio-notice" role="status">
          A trilha não iniciou.{" "}
          <button onClick={start}>Tentar novamente</button>
          <button
            aria-label="Dispensar aviso de áudio"
            onClick={() => setError(false)}
          >
            ×
          </button>
        </p>
      )}
    </SoundContext.Provider>
  );
}
