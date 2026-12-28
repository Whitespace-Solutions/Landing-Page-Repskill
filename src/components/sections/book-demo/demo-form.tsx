"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Cal, { getCalApi, type EmbedEvent } from "@calcom/embed-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, type Locale } from "@/components/locale";
import { EASE_OUT } from "@/components/motion/reveal";
import { ArrowRight, primaryButton } from "@/components/ui/button";
import { FormError, FormSuccess, SelectField, showErrors, TextField } from "@/components/ui/form-field";
import { bookDemoPage, type BookDemoPage } from "@/content/book-demo";
import { cn } from "@/lib/cn";
import { submitForm } from "@/lib/submit-form";
import { useReloadDraft } from "@/lib/use-reload-draft";

// Tanpa link Cal.com langkah 3 kosong: lebih baik build gagal daripada situs publik menampilkan langkah yang rusak.
if (!bookDemoPage.booking.calLink)
  throw new Error("bookDemoPage.booking.calLink is empty: paste the Cal.com link, e.g. repskill/intro-call");

type Values = {
  email: string;
  firstName: string;
  lastName: string;
  company: string;
  customerType: string;
  industry: string;
  reps: string;
  heardFrom: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = {
  email: "",
  firstName: "",
  lastName: "",
  company: "",
  customerType: "",
  industry: "",
  reps: "",
  heardFrom: "",
};

type Messages = BookDemoPage["form"]["errors"];

function validateContact(v: Values, messages: Messages) {
  const errors: Errors = {};
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.trim())) errors.email = messages.email;
  if (!v.firstName.trim()) errors.firstName = messages.firstName;
  if (!v.lastName.trim()) errors.lastName = messages.lastName;
  if (!v.company.trim()) errors.company = messages.company;
  return errors;
}

function validateTeam(v: Values, messages: Messages) {
  const errors: Errors = {};
  if (!v.customerType) errors.customerType = messages.customerType;
  if (!v.industry) errors.industry = messages.industry;
  if (!v.reps) errors.reps = messages.reps;
  return errors;
}

/** Paket yang diklik di halaman Pricing (`?plan=`); nilai lain diabaikan supaya URL tidak bisa menyisipkan teks ke email. */
const PLAN_NAMES: Record<string, string> = {
  monthly: "Monthly",
  annual: "Annual",
};

function interestedPlan(): string | undefined {
  const plan = new URLSearchParams(window.location.search).get("plan") ?? "";
  return Object.hasOwn(PLAN_NAMES, plan) ? PLAN_NAMES[plan] : undefined;
}

/** Pilihan yang teksnya berbeda di tiap bahasa: di draf disimpan nomor urutnya, bukan teksnya. */
const CHOICES = {
  customerType: "customerType",
  industry: "industry",
  reps: "reps",
  heardFrom: "source",
} as const;
const choiceFields = Object.keys(CHOICES) as (keyof typeof CHOICES)[];

/** Jadwal yang terpesan di Cal.com, waktu ISO */
type Booked = { start: string; end: string };

/** `finished`: jadwal sudah terpesan atau dilewati. Isiannya tidak ikut disimpan, hanya hasilnya. */
type Draft =
  | { step: number; values: Values; choices: Record<string, number> }
  | { finished: true; booked: Booked | null };

/** Data lead sebagai teks datar untuk email. */
function leadPayload(v: Values) {
  return {
    name: `${v.firstName.trim()} ${v.lastName.trim()}`,
    email: v.email.trim(),
    company: v.company.trim(),
    customerType: v.customerType,
    industry: v.industry,
    customerFacingReps: v.reps,
    heardFrom: v.heardFrom,
  };
}

/** "Rabu, 30 Desember 2026, 14.00–14.30 WIB". Tanpa `timeZone`: zona waktu browser, sama dengan kalendernya. */
function bookedTime({ start, end }: Booked, locale: Locale, timeZone?: string) {
  const language = locale === "id" ? "id-ID" : "en-US";
  const from = new Date(start);
  const date = new Intl.DateTimeFormat(language, { dateStyle: "full", timeZone });
  const time = new Intl.DateTimeFormat(language, {
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone,
  });
  return `${date.format(from)}, ${time.formatRange(from, new Date(end))}`;
}

/**
 * Book Demo tiga langkah: (1) email & nama → (2) pertanyaan tim → kirim lead → (3) halaman booking Cal.com, nama dan
 * email sudah terisi dari langkah 1.
 * Lead sudah terkirim di akhir langkah 2, jadi tidak hilang walau pengunjung tidak memilih jadwal.
 * Setelah jadwal terpesan, indikator dan judul langkah 3 berubah; konfirmasi Cal.com tetap tampil di bawahnya.
 */
export function DemoForm({ page }: { page: BookDemoPage }) {
  const { form, booking } = page;
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  /** Formulir ditutup dengan ucapan terima kasih: jadwal dilewati, atau halaman dimuat ulang sesudah jadwal terpesan */
  const [done, setDone] = useState(false);
  const [booked, setBooked] = useState<Booked | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const showPanel = useCallback(() => {
    const top = panel.current?.getBoundingClientRect().top ?? 0;
    // 72px = tinggi header yang menempel di atas
    if (top < 72) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Dipanggil saat judul langkah baru terpasang (sesudah animasi keluar langkah lama): fokus ke judul (pembaca layar &
  // keyboard) dan pastikan panel terlihat di HP
  const onStepTitle = useCallback(
    (title: HTMLHeadingElement | null) => {
      if (!title || !moved.current) return;
      title.focus({ preventScroll: true });
      showPanel();
    },
    [showPanel],
  );

  useEffect(() => {
    if (done) showPanel();
  }, [done, showPanel]);

  const { team } = form;
  const draft: Draft | null =
    done || booked
      ? { finished: true, booked }
      : values === EMPTY
        ? null
        : {
            step,
            values,
            choices: Object.fromEntries(
              choiceFields.map((field) => [field, team[CHOICES[field]].options.indexOf(values[field])]),
            ),
          };
  useReloadDraft("book-demo-draft", draft, (saved) => {
    if ("finished" in saved) {
      setBooked(saved.booked);
      setDone(true);
      return;
    }
    const chosen = choiceFields.map((field) => [
      field,
      team[CHOICES[field]].options[saved.choices[field]] ?? "",
    ]);
    setValues({ ...saved.values, ...Object.fromEntries(chosen) });
    setStep(saved.step);
  });

  const bookedText =
    booked && booking.booked.text.replace("{time}", bookedTime(booked, locale, booking.intro?.timeZone));

  useEffect(() => {
    if (step !== 2) return;
    const onBooked = ({ detail }: EmbedEvent<"bookingSuccessfulV2" | "rescheduleBookingSuccessfulV2">) => {
      const { status, startTime, endTime } = detail.data;
      // PENDING = masih menunggu konfirmasi kami: belum terpesan, jadi hanya layar Cal.com yang menjelaskannya
      if (status !== "ACCEPTED" || !startTime || !endTime) return;
      // Waktu yang tidak terbaca akan menjatuhkan halaman saat ditulis di judul
      if (Number.isNaN(Date.parse(startTime) + Date.parse(endTime))) return;
      moved.current = true;
      setBooked({ start: startTime, end: endTime });
    };
    const onCancelled = () => {
      moved.current = true;
      setBooked(null);
    };
    const api = getCalApi();
    const listen = (what: "on" | "off") =>
      api.then((cal) => {
        cal(what, { action: "bookingSuccessfulV2", callback: onBooked });
        cal(what, { action: "rescheduleBookingSuccessfulV2", callback: onBooked });
        cal(what, { action: "bookingCancelled", callback: onCancelled });
      });
    listen("on");
    return () => {
      listen("off");
    };
  }, [step]);

  const set = <K extends Field>(field: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const go = (next: number) => {
    moved.current = true;
    setState("idle");
    setStep(next);
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 0) {
      const found = validateContact(values, form.errors);
      if (Object.keys(found).length) return showErrors(event.currentTarget, () => setErrors(found));
      go(1);
      return;
    }

    const found = validateTeam(values, form.errors);
    if (Object.keys(found).length) return showErrors(event.currentTarget, () => setErrors(found));

    setState("sending");
    const lead = leadPayload(values);
    const plan = interestedPlan();
    const ok = await submitForm(
      page.source,
      {
        stage: "Demo request (the time is booked on Cal.com)",
        ...lead,
        ...(plan && { interestedPlan: plan }),
      },
      { subject: `New demo request: ${lead.name}, ${lead.company}`, replyTo: lead.email },
    );
    if (ok) go(2);
    else setState("error");
  }

  function onSkip() {
    moved.current = true;
    setDone(true);
  }

  return (
    <div
      ref={panel}
      className="scroll-mt-28 rounded-panel border border-line bg-white p-6 shadow-float sm:p-10 lg:p-8"
    >
      {done ? (
        <FormSuccess
          title={booked ? booking.booked.title : form.requested.title}
          body={bookedText ?? form.requested.body}
          className="min-h-[420px]"
        />
      ) : (
        <div className="flex flex-col gap-8 lg:gap-6">
          <StepIndicator
            steps={form.steps}
            progress={form.progress}
            current={step}
            done={booked ? booking.booked.step : undefined}
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              {step === 2 ? (
                <div data-booking className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    {/* `key`: judul baru = fokus pindah ke sana, sama seperti saat pindah langkah */}
                    <StepTitle key={bookedText} ref={onStepTitle}>
                      {booked ? booking.booked.title : form.steps[2]}
                    </StepTitle>
                    {(booked || booking.intro) && (
                      <p className="text-brand-charcoal">{bookedText ?? booking.intro?.text}</p>
                    )}
                  </div>
                  {/* Tinggi dipesan sejak awal: Cal.com kosong sampai skripnya dimuat, dan posisi panel dihitung sebelum itu */}
                  <div className="min-h-[560px]">
                    <Cal
                      calLink={booking.calLink}
                      config={{
                        name: leadPayload(values).name,
                        email: leadPayload(values).email,
                        layout: "month_view",
                        theme: "light",
                        ...(booking.intro && { "cal.tz": booking.intro.timeZone }),
                      }}
                      className="w-full"
                    />
                  </div>
                  {!booked && (
                    <button
                      type="button"
                      onClick={onSkip}
                      className="self-center text-sm font-semibold text-brand-charcoal underline-offset-4 hover:text-brand-grey hover:underline"
                    >
                      {booking.skip}
                    </button>
                  )}
                </div>
              ) : (
                <form method="post" onSubmit={onSubmit} noValidate className="flex flex-col gap-5 lg:gap-4">
                  {step === 0 ? (
                    <>
                      <StepTitle ref={onStepTitle}>{form.contact.title}</StepTitle>
                      <TextField
                        label={form.contact.email}
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        error={errors.email}
                        onChange={(v) => set("email", v)}
                      />
                      <div className="grid gap-5 sm:grid-cols-2 lg:gap-4">
                        <TextField
                          label={form.contact.firstName}
                          name="firstName"
                          autoComplete="given-name"
                          value={values.firstName}
                          error={errors.firstName}
                          onChange={(v) => set("firstName", v)}
                        />
                        <TextField
                          label={form.contact.lastName}
                          name="lastName"
                          autoComplete="family-name"
                          value={values.lastName}
                          error={errors.lastName}
                          onChange={(v) => set("lastName", v)}
                        />
                      </div>
                      <TextField
                        label={form.contact.company}
                        name="company"
                        autoComplete="organization"
                        value={values.company}
                        error={errors.company}
                        onChange={(v) => set("company", v)}
                      />
                      <button
                        type="submit"
                        className={cn(
                          "mt-2 inline-flex items-center justify-center gap-2 self-start rounded-button px-6 py-4 text-base font-semibold transition-colors lg:py-3.5",
                          primaryButton,
                        )}
                      >
                        {form.contact.next}
                        <ArrowRight />
                      </button>
                    </>
                  ) : (
                    <>
                      <StepTitle ref={onStepTitle}>{form.team.title}</StepTitle>
                      <SelectField
                        label={form.team.customerType.label}
                        name="customerType"
                        options={form.team.customerType.options}
                        value={values.customerType}
                        error={errors.customerType}
                        onChange={(v) => set("customerType", v)}
                      />
                      <SelectField
                        label={form.team.industry.label}
                        name="industry"
                        options={form.team.industry.options}
                        value={values.industry}
                        error={errors.industry}
                        onChange={(v) => set("industry", v)}
                      />
                      <SelectField
                        label={form.team.reps.label}
                        name="reps"
                        options={form.team.reps.options}
                        value={values.reps}
                        error={errors.reps}
                        onChange={(v) => set("reps", v)}
                      />
                      <SelectField
                        label={form.team.source.label}
                        name="heardFrom"
                        optional
                        options={form.team.source.options}
                        value={values.heardFrom}
                        onChange={(v) => set("heardFrom", v)}
                      />

                      {state === "error" && <FormError>{form.error}</FormError>}

                      <div className="mt-2 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => go(0)}
                          className="rounded-button border-[1.5px] border-line px-6 py-4 text-base font-semibold text-brand-grey transition-colors hover:border-brand-grey lg:py-3.5"
                        >
                          {form.team.back}
                        </button>
                        <button
                          type="submit"
                          disabled={state === "sending"}
                          className={cn(
                            "inline-flex items-center justify-center gap-2 rounded-button px-6 py-4 text-base font-semibold transition-colors lg:py-3.5",
                            primaryButton,
                          )}
                        >
                          {state === "sending" ? form.sending : form.team.submit}
                          {state !== "sending" && <ArrowRight />}
                        </button>
                      </div>
                      <p className="text-caption text-brand-charcoal">{form.consent}</p>
                    </>
                  )}
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

function StepTitle({ children, ref }: { children: React.ReactNode; ref: React.Ref<HTMLHeadingElement> }) {
  return (
    <h2 ref={ref} tabIndex={-1} className="text-h3 outline-none">
      {children}
    </h2>
  );
}

/** `progress` ("Step 1 of 3") + tiga segmen: selesai = amber, sekarang = oranye, belum = line. `done` = nama langkah terakhir setelah selesai. */
function StepIndicator({
  steps,
  progress,
  current,
  done,
}: {
  steps: string[];
  progress: string;
  current: number;
  done?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-caption font-semibold text-brand-charcoal">
        {progress.replace("{n}", String(current + 1)).replace("{total}", String(steps.length))} ·{" "}
        <span className="text-brand-grey">{done ?? steps[current]}</span>
      </p>
      <ol className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((label, i) => (
          <li
            key={label}
            aria-current={i === current ? "step" : undefined}
            className={cn(
              "h-1.5 rounded-full transition-colors duration-300",
              i < current || done ? "bg-brand-amber" : i === current ? "bg-brand-orange" : "bg-line",
            )}
          >
            <span className="sr-only">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
