"use client";

import { useEffect, useRef } from "react";

type AmbientVideoProps = {
  src: string;
  poster: string;
  label: string;
  className?: string;
};

export function AmbientVideo({
  src,
  poster,
  label,
  className = "",
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reduceQuery.matches;
    let visible = false;
    let disposed = false;
    let observer: IntersectionObserver | null = null;

    const playIfAllowed = () => {
      if (disposed || reduced || !visible || document.hidden) {
        return;
      }
      const attempt = video.play();
      if (attempt) {
        attempt.catch(() => {
          // Poster tetap tampil bila browser menolak autoplay.
        });
      }
    };

    const pauseVideo = () => {
      if (!video.paused) {
        video.pause();
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visible = entry.isIntersecting;
            if (visible) {
              playIfAllowed();
            } else {
              pauseVideo();
            }
          }
        },
        { threshold: 0.35 },
      );
      observer.observe(video);
    } else {
      visible = true;
      playIfAllowed();
    }

    const handleReducedChange = () => {
      reduced = reduceQuery.matches;
      if (reduced) {
        pauseVideo();
      } else {
        playIfAllowed();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseVideo();
      } else {
        playIfAllowed();
      }
    };

    reduceQuery.addEventListener("change", handleReducedChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      disposed = true;
      observer?.disconnect();
      reduceQuery.removeEventListener("change", handleReducedChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      pauseVideo();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={`ambient-video ${className}`.trim()}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      tabIndex={-1}
    />
  );
}
