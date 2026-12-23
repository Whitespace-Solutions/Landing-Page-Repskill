"use client";

import Image from "next/image";
import liveCall from "@/assets/images/hero/live-call.webp";
import { Floating, type Pointer } from "@/components/motion/parallax";
import { Orb } from "@/components/sections/shared/orb";
import { HexOutline } from "@/components/ui/wireframe";
import { heroNotes } from "@/content/home";
import { cn } from "@/lib/cn";
import { type CallSample, CallSampleTranscript } from "./call-sample";

/** Kartu keterangan menempel di tepi ponsel, hanya menumpuk ±20px supaya isi layarnya tetap terbaca. Mulai `xl` (di bawah itu tidak muat). */
const noteLayout = [
  { position: "right-[calc(50%+104px)] top-[38%]", depth: 44, duration: "8s", delay: "0s" },
  { position: "left-[calc(50%+104px)] top-[78%]", depth: 60, duration: "9.5s", delay: "-3s" },
];

/**
 * Ilustrasi hero Home: layar panggilan live yang sesungguhnya (AI jadi pembeli, Bahasa Indonesia) dalam bingkai ponsel,
 * di depan wireframe oranye yang berputar pelan. Dua kartu keterangan dan dua heksagon garis melayang di sekitarnya.
 * Semua bergeser mengikuti kursor (parallax, `mx`/`my` = -0.5…0.5) dan berhenti saat "reduce motion".
 * Seluruh ilustrasi dekoratif (`aria-hidden`): isinya sudah dijelaskan oleh judul, paragraf, dan section Practice.
 */
export function HeroOrb({ mx, my, sample }: Pointer & { sample: CallSample }) {
  return (
    <Orb
      mx={mx}
      my={my}
      front={
        <div className="@container relative w-[214px] overflow-hidden rounded-[30px] border-[6px] border-brand-grey bg-brand-grey shadow-pop sm:w-[240px] lg:w-[clamp(220px,18.5vw,264px)]">
          <Image src={liveCall} alt="" priority className="block h-auto w-full rounded-[24px]" />
          {sample.started && <CallSampleTranscript time={sample.time} />}
        </div>
      }
    >
      <Floating
        className="top-[2%] right-[3%] aspect-square w-[52px] text-brand-orange opacity-50"
        animation="motion-safe:animate-hex-float"
        depth={40}
        duration="9s"
        delay="0s"
        mx={mx}
        my={my}
      >
        <HexOutline className="block size-full" />
      </Floating>
      <Floating
        className="top-[22%] left-[2%] aspect-square w-[28px] text-brand-grey opacity-42 sm:w-[38px]"
        animation="motion-safe:animate-hex-float"
        depth={64}
        duration="7.5s"
        delay="-2s"
        mx={mx}
        my={my}
      >
        <HexOutline className="block size-full" />
      </Floating>

      {heroNotes.map((note, i) => {
        const layout = noteLayout[i];
        return (
          <Floating
            key={note.title}
            className={cn("z-3 hidden xl:block", layout.position)}
            animation="motion-safe:animate-float-soft"
            depth={layout.depth}
            duration={layout.duration}
            delay={layout.delay}
            mx={mx}
            my={my}
          >
            <div className="flex w-max max-w-[146px] flex-col gap-0.5 rounded-xl border border-line/80 bg-white/95 px-3 py-2 shadow-pop backdrop-blur-sm">
              <span className="text-[13px] font-bold text-brand-grey">{note.title}</span>
              <span className="text-xs leading-snug text-brand-charcoal">{note.body}</span>
            </div>
          </Floating>
        );
      })}
    </Orb>
  );
}
