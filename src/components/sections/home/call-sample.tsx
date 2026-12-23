"use client";

import { useEffect, useRef, useState } from "react";
import { heroCall } from "@/content/hero-call";
import { cn } from "@/lib/cn";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Status pemutar contoh panggilan: dipakai bersama oleh tombol di bawah ponsel dan transkrip di layar ponselnya. */
export function useCallSample() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  // `timeupdate` hanya ±4x per detik; cukup untuk angka dan garis, dan berhenti sendiri saat dijeda
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const update = () => setTime(audio.currentTime);
    const play = () => setPlaying(true);
    const pause = () => setPlaying(false);
    const ended = () => {
      audio.currentTime = 0;
      setPlaying(false);
      setTime(0);
    };
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("play", play);
    audio.addEventListener("pause", pause);
    audio.addEventListener("ended", ended);
    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("play", play);
      audio.removeEventListener("pause", pause);
      audio.removeEventListener("ended", ended);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play();
    else audio.pause();
  };

  return { audioRef, playing, time, started: playing || time > 0, toggle };
}

export type CallSample = ReturnType<typeof useCallSample>;

/** Tombol putar contoh panggilan. Tidak pernah berbunyi sendiri; berkas suaranya baru diunduh saat diklik. */
export function CallSampleButton({ sample }: { sample: CallSample }) {
  const { audioRef, playing, time, started, toggle } = sample;
  return (
    <div className="relative z-4 mx-auto mt-3 flex w-full max-w-[300px] flex-col items-center gap-2 lg:ml-[6%] lg:w-[82%] lg:max-w-none">
      <button
        type="button"
        onClick={toggle}
        aria-label={
          playing ? "Pause the practice call" : `Play a practice call, ${heroCall.duration} seconds`
        }
        className="group flex min-h-13 w-[268px] cursor-pointer items-center gap-3 rounded-full border border-line bg-white py-1.5 pr-5 pl-1.5 text-left shadow-pop transition-colors hover:border-brand-orange"
      >
        <span className="flex size-10 flex-none items-center justify-center rounded-full bg-brand-orange text-white transition-colors group-hover:bg-brand-orange-hover">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
            {playing ? (
              <path d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z" />
            ) : (
              <path d="M4 1.8v12.4a.6.6 0 0 0 .92.5l9.6-6.2a.6.6 0 0 0 0-1L4.92 1.3a.6.6 0 0 0-.92.5Z" />
            )}
          </svg>
        </span>
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="flex items-baseline justify-between gap-2 text-sm font-bold text-brand-grey">
            Hear a practice call
            <span className="text-xs font-semibold text-brand-charcoal tabular-nums">
              {clock(started ? heroCall.duration - time : heroCall.duration)}
            </span>
          </span>
          {started && (
            <span className="block h-1 overflow-hidden rounded-full bg-line" aria-hidden>
              <span
                className="block h-full rounded-full bg-brand-orange"
                style={{ width: `${Math.min(100, (time / heroCall.duration) * 100)}%` }}
              />
            </span>
          )}
        </span>
      </button>
      <p className="text-caption text-brand-charcoal">{heroCall.note}</p>
      <audio ref={audioRef} src={heroCall.src} preload="none" />
      {/* Isi rekaman dalam teks, untuk pembaca layar */}
      <ol className="sr-only" lang="id">
        {heroCall.turns.map((turn) => (
          <li key={turn.at}>
            {turn.who === "ai" ? "Andi (AI buyer)" : "Rani (rep)"}: {turn.text}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Transkrip yang ikut berjalan di layar ponsel, menutup transkrip di gambarnya selama contoh diputar. */
export function CallSampleTranscript({ time }: { time: number }) {
  const spoken = heroCall.turns.filter((turn) => turn.at <= time).slice(-2);
  return (
    <div className="absolute inset-x-[3.6%] top-[17%] flex h-[41%] flex-col justify-end gap-[3cqw] overflow-hidden rounded-b-[5cqw] bg-[#3a302d] p-[4cqw]">
      {spoken.map((turn) => (
        <div
          key={turn.at}
          className={cn("flex flex-col gap-[1cqw]", turn.who === "ai" ? "items-start" : "items-end")}
        >
          <span
            className={cn(
              "text-[3.4cqw] font-bold tracking-wider uppercase",
              turn.who === "ai" ? "text-white/60" : "text-[#ffad85]",
            )}
          >
            {turn.who === "ai" ? "Andi (buyer)" : "You"}
          </span>
          <span
            className={cn(
              "max-w-[92%] rounded-[4cqw] px-[4cqw] py-[2.6cqw] text-[4.7cqw] leading-[1.35]",
              turn.who === "ai"
                ? "rounded-tl-none bg-white/12 text-white"
                : "rounded-tr-none bg-[#ffad85] text-[#1b1210]",
            )}
          >
            {turn.text}
          </span>
        </div>
      ))}
    </div>
  );
}
