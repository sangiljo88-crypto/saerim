"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { HERO_POSTER } from "@/lib/hero-media";

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribe = (update: () => void) => {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
};
const reducedMotion = () => window.matchMedia(motionQuery).matches;
const posterOnly = () => true;
const background = "absolute inset-0 -z-20 h-full w-full object-cover object-center";

type Props = { src: string; playLabel: string; pauseLabel: string };

export function HeroVideo(props: Props) {
  const reduced = useSyncExternalStore(subscribe, reducedMotion, posterOnly);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={HERO_POSTER} alt="" fetchPriority="high" className={background} />
      {!reduced && <MotionLayer key={props.src} {...props} />}
    </>
  );
}

function MotionLayer({ src, playLabel, pauseLabel }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  function togglePlayback() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <>
      <video ref={ref} src={src} poster={HERO_POSTER} className={background}
        aria-hidden="true" autoPlay muted loop playsInline
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <button type="button" onClick={togglePlayback} aria-label={playing ? pauseLabel : playLabel}
        title={playing ? pauseLabel : playLabel}
        className="absolute bottom-5 right-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/60 bg-black/45 text-white hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-8 sm:right-8">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M4 2l10 6-10 6z"} />
        </svg>
      </button>
    </>
  );
}
