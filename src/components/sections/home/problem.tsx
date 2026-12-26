import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { DuoIcon } from "@/components/ui/duo-icon";
import { HighlightText } from "@/components/ui/highlight-text";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { problemSection, type ProblemRep } from "@/content/home";
import { cn } from "@/lib/cn";

/**
 * Section masalah di Home, digambar sebagai satu percakapan: keberatan pelanggan di kiri (di HP: di atas), lalu garis yang
 * bercabang ke tiga sales. Jawaban sales terbaik berwarna; dua yang lain abu-abu. Tiap baris berakhir di masalahnya.
 */
export function Problem(props: Partial<typeof problemSection>) {
  const { customer, reps, closing, ...header } = { ...problemSection, ...props };

  return (
    <Section id="problem" tone="white">
      <SectionHeader {...header} layout="side" centerOnMobile />

      <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] lg:items-center">
        <Reveal className="relative lg:pr-10">
          <figure className="rounded-card rounded-bl-none bg-brand-grey p-6 text-white sm:p-8 lg:rounded-br-none lg:rounded-bl-card">
            <figcaption className="text-caption font-bold tracking-[0.12em] text-brand-amber uppercase">
              {customer.label}
            </figcaption>
            <blockquote className="mt-3 text-h2 text-balance">“{customer.quote}”</blockquote>
          </figure>
          {/* Batang dari pelanggan ke cabang (laptop) */}
          <span aria-hidden className="absolute top-1/2 right-0 hidden h-px w-10 bg-brand-grey/30 lg:block" />
        </Reveal>

        <Stagger as="ul" className="flex flex-col lg:grid lg:auto-rows-fr" stagger={0.18} delay={0.15}>
          {reps.map((rep, i) => (
            <RepRow key={rep.name} rep={rep} first={i === 0} last={i === reps.length - 1} />
          ))}
        </Stagger>
      </div>

      <Reveal>
        <p className="mt-10 text-center text-h3 text-balance text-brand-grey lg:mt-12">
          <HighlightText text={closing.text} highlight={closing.highlight} />
        </p>
      </Reveal>
    </Section>
  );
}

/** Satu cabang: garis dari pelanggan → siapa yang menjawab → jawabannya → masalah yang ditunjukkannya. */
function RepRow({ rep, first, last }: { rep: ProblemRep; first: boolean; last: boolean }) {
  return (
    <StaggerItem as="li" className="relative pt-4 pl-7 sm:pl-10 lg:py-2">
      {/* Garis tegak yang dibagi semua baris; di laptop dipotong di tengah baris pertama dan terakhir */}
      <span
        aria-hidden
        className={cn(
          "absolute left-0 w-px bg-brand-grey/30",
          "top-0",
          last ? "h-1/2" : "h-full",
          first && "lg:top-1/2 lg:h-1/2",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "absolute left-0 h-px w-7 sm:w-10",
          "top-1/2",
          rep.best ? "bg-brand-orange" : "bg-brand-grey/30",
        )}
      />
      <div
        className={cn(
          "grid h-full gap-4 rounded-card border bg-white p-5 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:items-center sm:gap-6 sm:p-6",
          rep.best ? "border-brand-orange" : "border-line",
        )}
      >
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden
            className={cn(
              "flex size-11 flex-none items-center justify-center rounded-full text-sm font-bold",
              rep.best ? "bg-brand-orange/10 text-brand-orange-deep" : "bg-surface text-brand-charcoal",
            )}
          >
            {rep.initials}
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-sm text-brand-charcoal">
              <strong className="text-brand-grey">{rep.name}</strong> · {rep.role}
            </span>
            <q
              className={cn(
                "quotes-['“'_'”'] text-lead font-semibold text-pretty",
                rep.best ? "text-brand-grey" : "text-brand-charcoal",
              )}
            >
              {rep.answer}
            </q>
          </span>
        </div>
        <div className="flex items-center gap-3.5 border-t border-line pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
          <DuoIcon name={rep.icon} size={32} animated className="flex-none" />
          <span className="flex flex-col">
            <strong className="text-brand-grey">{rep.title}</strong>
            <span className="text-sm text-brand-charcoal">{rep.body}</span>
          </span>
        </div>
      </div>
    </StaggerItem>
  );
}
