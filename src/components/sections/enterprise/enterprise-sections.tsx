import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { MessageForm } from "@/components/sections/shared/message-form";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TwoWayTable } from "@/components/sections/shared/two-way-table";
import { Faq } from "@/components/sections/shared/faq";
import { PageHero } from "@/components/sections/shared/page-hero";
import type { EnterprisePage } from "@/content/enterprise";

/** Seluruh halaman Enterprise, satu desain untuk `/enterprise/` dan `/id/enterprise/`. */
export function EnterprisePageView({ page }: { page: EnterprisePage }) {
  return (
    <>
      <PageHero {...page.hero} centerOnMobile />
      <EnterpriseOptions page={page} />
      <EnterpriseBuild page={page} />
      <EnterpriseProcess page={page} />
      <EnterpriseSecurity page={page} />
      <Faq {...page.faq} />
      <EnterpriseTalk page={page} />
    </>
  );
}

/** Langganan vs solusi khusus. Tabel mulai `md`; di bawahnya tiap kolom jadi satu kartu supaya tidak perlu digeser. */
function EnterpriseOptions({ page }: { page: EnterprisePage }) {
  const { topic, columns, rows, ...header } = page.options;
  return (
    <Section tone="surface">
      <SectionHeader {...header} centerOnMobile />
      <TwoWayTable topic={topic} columns={columns} rows={rows} />
    </Section>
  );
}

/** Daftar yang bisa dibuat khusus: dua kolom bergaris, bukan kartu. */
function EnterpriseBuild({ page }: { page: EnterprisePage }) {
  const { items, ...header } = page.build;
  return (
    <Section>
      <SectionHeader {...header} centerOnMobile />
      <Reveal className="mt-10 lg:mt-14">
        <dl className="grid gap-x-16 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.title} className="border-t border-line py-7">
              <dt className="text-h3">{item.title}</dt>
              <dd className="mt-2 max-w-[52ch] leading-relaxed text-brand-charcoal">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

function EnterpriseProcess({ page }: { page: EnterprisePage }) {
  const { steps, ...header } = page.process;
  return (
    <Section tone="linen">
      <SectionHeader {...header} layout="side" centerOnMobile />
      <Reveal className="mt-10 lg:mt-14">
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-brand-grey pt-5">
              <span className="text-sm font-bold text-brand-orange-deep">{i + 1}</span>
              <h3 className="mt-1 text-h3">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-brand-charcoal">{step.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

function EnterpriseSecurity({ page }: { page: EnterprisePage }) {
  const { items, ...header } = page.security;
  return (
    <Section id="security" tone="dark">
      <SectionHeader {...header} layout="side" tone="dark" centerOnMobile />
      <Reveal className="mt-10 lg:mt-14">
        <dl className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="border-t border-white/15 py-6">
              <dt className="text-lg font-bold">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-line">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

/** Penutup halaman: "Talk to Us" mengirim email ke tim. Demo dengan jadwal tetap lewat Book Demo. */
function EnterpriseTalk({ page }: { page: EnterprisePage }) {
  const { form, demo, ...header } = page.talk;
  return (
    <Section id="talk" tone="linen">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="flex flex-col gap-6 max-lg:items-center max-lg:text-center">
          <SectionHeader {...header} centerOnMobile />
          <p className="text-base text-brand-charcoal">
            {demo.text}{" "}
            <Link
              href={demo.link.href}
              className="font-semibold text-brand-orange-deep underline-offset-4 hover:underline"
            >
              {demo.link.label}
            </Link>
          </p>
        </div>
        <Reveal delay={0.15}>
          <MessageForm copy={form} />
        </Reveal>
      </div>
    </Section>
  );
}
