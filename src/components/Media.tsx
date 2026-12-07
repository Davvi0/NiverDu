import { useEffect, useRef, useState } from "react";
import type { Memory } from "../config/story";
export function Media({
  item,
  index = "01",
  priority = false,
  controls = false,
  ambient = false,
}: {
  item: Memory;
  index?: string;
  priority?: boolean;
  controls?: boolean;
  ambient?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!ambient || !element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !reduced.matches && !document.hidden)
        void element.play().catch(() => {});
      else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      element.pause();
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
    };
  }, [ambient, item.src]);
  if (!item.src || failed)
    return (
      <div
        className="empty-frame"
        role="img"
        aria-label={`${item.alt}: fotografia ainda não adicionada`}
      >
        <span className="frame-corner">MEMÓRIA A PREENCHER</span>
        <span className="frame-number">{index}</span>
        <div className="frame-bottom">
          <span>{item.caption}</span>
          <span>35 MM</span>
        </div>
      </div>
    );
  return item.kind === "video" ? (
    <video
      ref={video}
      src={item.src}
      poster={item.poster}
      controls={controls}
      muted={ambient}
      loop={ambient}
      playsInline
      preload="none"
      onError={() => setFailed(true)}
      aria-label={item.alt}
    />
  ) : (
    <img
      src={item.src}
      alt={item.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      style={{ objectPosition: item.position }}
      onError={() => setFailed(true)}
    />
  );
}
