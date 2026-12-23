"use client";

import { useRef, useState } from "react";
import { callSample } from "@/content/call-sample";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * Contoh panggilan latihan yang bisa diputar (halaman Practice). Tidak pernah berbunyi sendiri, berkasnya baru diunduh
 * saat diklik, dan kalimat yang sedang diucapkan tampil sebagai teks.
 */
export function CallSample() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const started = playing || time > 0;
  const line = started ? callSample.lines.findLast((l) => l.at <= time) : undefined;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play();
    else audio.pause();
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={
          playing ? "Pause the practice call" : `Play a practice call, ${callSample.duration} seconds`
        }
        className="group mt-4 flex w-full cursor-pointer items-start gap-4 rounded-card border border-line bg-white p-4 text-left shadow-float transition-colors hover:border-brand-orange"
      >
        <span className="flex size-12 flex-none items-center justify-center rounded-full bg-brand-orange text-white transition-colors group-hover:bg-brand-orange-hover">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
            <path
              d={
                playing
                  ? "M3.5 2h3v12h-3zM9.5 2h3v12h-3z"
                  : "M4 1.8v12.4a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1L4.92 1.3a.6.6 0 0 0-.92.5Z"
              }
            />
          </svg>
        </span>
        <span className="flex flex-1 flex-col gap-1">
          <span className="flex items-baseline justify-between gap-3 font-bold text-brand-grey">
            Hear a practice call
            <span className="text-sm font-semibold text-brand-charcoal tabular-nums">
              {clock(started ? Math.max(0, callSample.duration - time) : callSample.duration)}
            </span>
          </span>
          {/* Tinggi tetap supaya halaman tidak bergeser saat kalimatnya berganti */}
          <span className="block min-h-[6em] text-[15px] leading-normal text-brand-charcoal sm:min-h-[3em]">
            {line ? (
              <span lang="id">
                <b className="text-brand-grey">{line.who === "ai" ? "Andi (AI):" : "Rani:"}</b> {line.text}
              </span>
            ) : (
              callSample.intro
            )}
          </span>
          <span className="mt-1 block h-1 overflow-hidden rounded-full bg-line" aria-hidden>
            <span
              className="block h-full rounded-full bg-brand-orange"
              style={{ width: `${Math.min(100, (time / callSample.duration) * 100)}%` }}
            />
          </span>
        </span>
      </button>
      <audio
        ref={audioRef}
        src={callSample.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={(e) => {
          e.currentTarget.currentTime = 0;
          setPlaying(false);
          setTime(0);
        }}
      />
      {/* Isi rekaman dalam teks, untuk pembaca layar */}
      <ol className="sr-only" lang="id">
        {callSample.lines.map((l) => (
          <li key={l.at}>
            {l.who === "ai" ? "Andi, AI buyer" : "Rani, sales rep"}: {l.text}
          </li>
        ))}
      </ol>
    </>
  );
}
