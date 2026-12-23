"use client";

import { useRef, useState } from "react";
import { callSample, type CallLanguage } from "@/content/call-sample";
import { cn } from "@/lib/cn";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * Contoh panggilan latihan yang bisa diputar (halaman Practice), bahasa Inggris atau Indonesia. Tidak pernah berbunyi
 * sendiri, berkasnya baru diunduh saat diklik, dan kalimat yang sedang diucapkan tampil sebagai teks.
 */
export function CallSample() {
  const audios = useRef<Partial<Record<CallLanguage, HTMLAudioElement | null>>>({});
  const [lang, setLang] = useState<CallLanguage>("en");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const sample = callSample.calls.find((c) => c.lang === lang) ?? callSample.calls[0];
  const started = playing || time > 0;
  const line = started ? sample.lines.findLast((l) => l.at <= time) : undefined;

  const toggle = () => {
    const audio = audios.current[lang];
    if (!audio) return;
    if (audio.paused) void audio.play();
    else audio.pause();
  };

  // Ganti bahasa mulai dari awal; kalau sedang diputar, versi yang baru langsung lanjut berbunyi
  const choose = (next: CallLanguage) => {
    if (next === lang) return;
    const current = audios.current[lang];
    if (current) {
      current.pause();
      current.currentTime = 0;
    }
    setLang(next);
    setTime(0);
    if (playing) void audios.current[next]?.play();
  };

  return (
    <div className="mt-4 rounded-card border border-line bg-white shadow-float transition-colors hover:border-brand-orange">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the practice call" : `Play a practice call, ${sample.duration} seconds`}
        className="group flex w-full cursor-pointer items-start gap-4 rounded-card p-4 pb-3 text-left"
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
              {clock(started ? Math.max(0, sample.duration - time) : sample.duration)}
            </span>
          </span>
          {/* Tinggi tetap supaya halaman tidak bergeser saat kalimatnya berganti */}
          <span className="block min-h-[7.5em] text-[15px] leading-normal text-brand-charcoal min-[360px]:min-h-[6em] sm:min-h-[3em]">
            {line ? (
              <span lang={lang}>
                <b className="text-brand-grey">{line.who === "ai" ? "Andi (AI buyer):" : "Rani:"}</b> {line.text}
              </span>
            ) : (
              callSample.intro
            )}
          </span>
          <span className="mt-1 block h-1 overflow-hidden rounded-full bg-line" aria-hidden>
            <span
              className="block h-full rounded-full bg-brand-orange"
              style={{ width: `${Math.min(100, (time / sample.duration) * 100)}%` }}
            />
          </span>
        </span>
      </button>
      <div role="group" aria-label="Call language" className="flex flex-wrap gap-2 px-3 pb-3 sm:pl-[68px]">
        {callSample.calls.map((c) => (
          <button
            key={c.lang}
            type="button"
            onClick={() => choose(c.lang)}
            aria-pressed={c.lang === lang}
            className={cn(
              "min-h-11 cursor-pointer rounded-button px-4 text-sm font-semibold transition-colors",
              c.lang === lang
                ? "bg-brand-grey text-white"
                : "text-brand-charcoal hover:bg-brand-grey/5 hover:text-brand-grey",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      {callSample.calls.map((c) => (
        <audio
          key={c.lang}
          ref={(el) => {
            audios.current[c.lang] = el;
          }}
          src={c.src}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            if (c.lang === lang) setTime(e.currentTarget.currentTime);
          }}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            setPlaying(false);
            setTime(0);
          }}
        />
      ))}
      {/* Isi rekaman dalam teks, untuk pembaca layar */}
      <ol className="sr-only" lang={lang}>
        {sample.lines.map((l) => (
          <li key={l.at}>
            {l.who === "ai" ? "Andi, AI buyer" : "Rani, sales rep"}: {l.text}
          </li>
        ))}
      </ol>
    </div>
  );
}
