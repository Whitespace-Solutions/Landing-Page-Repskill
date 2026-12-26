/**
 * Harga paket dibaca langsung dari backend Repskill: `GET /api/public/pricing`, daftar harga yang Super Admin
 * publikasikan di Plans & prices. Tidak ada angka harga di kode situs ini. Harga dimuat dua kali: saat build, supaya ada
 * di HTML untuk mesin pencari, lalu di browser, supaya perubahan di Super Admin langsung tampil bagi pengunjung tanpa
 * rebuild. Angka di HTML sendiri baru berubah saat deploy berikutnya.
 *
 * Bila belum ada daftar yang dipublikasikan atau backend gagal, hasilnya `unavailable` dengan alasan sebenarnya
 * (halaman menampilkan jalur Book a demo, bukan angka lama).
 */
import type { PricingCopy, PricingPlan, TokenAddOn } from "@/content/pricing";
import type { FaqData } from "@/content/types";

/** Alamat backend; ganti lewat `NEXT_PUBLIC_PRICING_API_URL` (mis. staging) saat build atau dev. */
export const PRICING_API_URL =
  process.env.NEXT_PUBLIC_PRICING_API_URL || "https://app.repskill.ai/api/public/pricing";

type ApiPlan = {
  id: "monthly" | "annual";
  perMonthIdr: number;
  periodTotalIdr: number;
  listTotalIdr: number | null;
  savePct: number;
  credits: number;
  features: string[];
  /** Baris yang sama dalam bahasa Indonesia dari Super Admin; `null` bila belum diisi */
  featuresId?: (string | null)[];
  recommended: boolean;
};

export type PublishedPricing = {
  ppnBps: number | null;
  plans: ApiPlan[];
  topups: { credits: number; priceIdr: number }[];
  /** Tanya-jawab dari Super Admin untuk /pricing/ dan (`faqId`) /id/pricing/; tidak ada = halaman itu memakai teks bawaannya */
  faq?: FaqData["items"];
  faqId?: FaqData["items"];
};

export type PricingResult =
  | { status: "ready"; pricing: PublishedPricing }
  | { status: "not-published" }
  | { status: "unavailable"; cause: "unreachable" | "refused" | "unexpected"; detail: string };

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v >= 0;

function parsePlan(v: unknown): ApiPlan | null {
  if (!isRecord(v)) return null;
  const ok =
    (v.id === "monthly" || v.id === "annual") &&
    isNum(v.perMonthIdr) &&
    isNum(v.periodTotalIdr) &&
    (v.listTotalIdr === null || isNum(v.listTotalIdr)) &&
    isNum(v.savePct) &&
    isNum(v.credits) &&
    Array.isArray(v.features) &&
    v.features.every((f) => typeof f === "string") &&
    typeof v.recommended === "boolean";
  if (!ok) return null;
  const lines = v.featuresId;
  const known = Array.isArray(lines) && lines.every((f) => f === null || typeof f === "string");
  return { ...(v as ApiPlan), featuresId: known ? lines : undefined };
}

/** Isi yang tidak dikenal tidak menghalangi harga: tanya-jawabnya saja yang dilewati, dengan catatan di console. */
function parseFaq(v: unknown): PublishedPricing["faq"] {
  if (v === undefined || (Array.isArray(v) && v.length === 0)) return undefined;
  const items = Array.isArray(v)
    ? v.map((i) =>
        isRecord(i) &&
        typeof i.question === "string" &&
        typeof i.answer === "string" &&
        i.question.trim() &&
        i.answer.trim()
          ? { question: i.question.trim(), answer: i.answer.trim() }
          : null,
      )
    : [null];
  if (items.includes(null)) {
    console.error("Pricing: the published questions have an unexpected shape, showing the built-in ones");
    return undefined;
  }
  return items as FaqData["items"];
}

function parse(body: unknown): PricingResult {
  if (!isRecord(body)) return { status: "unavailable", cause: "unexpected", detail: "no price list" };
  if (body.published === false) return { status: "not-published" };
  if (body.published !== true || !Array.isArray(body.plans) || !Array.isArray(body.topups)) {
    return { status: "unavailable", cause: "unexpected", detail: "no price list" };
  }
  const plans = body.plans.map(parsePlan);
  const topups = body.topups.map((t) =>
    isRecord(t) && isNum(t.credits) && t.credits > 0 && isNum(t.priceIdr)
      ? { credits: t.credits, priceIdr: t.priceIdr }
      : null,
  );
  const monthly = plans.find((p) => p?.id === "monthly");
  const annual = plans.find((p) => p?.id === "annual");
  if (!monthly || !annual || topups.includes(null) || plans.includes(null)) {
    return { status: "unavailable", cause: "unexpected", detail: "price list shape" };
  }
  return {
    status: "ready",
    pricing: {
      ppnBps: isNum(body.ppnBps) ? body.ppnBps : null,
      plans: [monthly, annual],
      topups: topups as PublishedPricing["topups"],
      faq: parseFaq(body.faq),
      faqId: parseFaq(body.faqId),
    },
  };
}

export async function fetchPublicPricing(signal?: AbortSignal): Promise<PricingResult> {
  let res: Response;
  try {
    res = await fetch(PRICING_API_URL, { headers: { Accept: "application/json" }, signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    return {
      status: "unavailable",
      cause: "unreachable",
      detail: err instanceof Error ? err.message : "network error",
    };
  }
  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    // Not JSON: the status line below still says what happened.
  }
  if (!res.ok) {
    const said = isRecord(body) && typeof body.error === "string" ? `: ${body.error}` : "";
    return { status: "unavailable", cause: "refused", detail: `${res.status}${said}` };
  }
  return parse(body);
}

/** `5000000` → `5.000.000` (rupiah, titik ribuan; tanpa Intl supaya sama di setiap browser). */
export const formatIdr = (n: number): string => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/** `1000` → `1,000`; kredit pecahan tampil apa adanya (`0.5`). `thousands` "." = penulisan Indonesia (`1.000`, `0,5`). */
export const formatCredits = (n: number, thousands: PricingCopy["thousands"] = ","): string => {
  const [whole, frac] = String(n).split(".");
  const decimal = thousands === "," ? "." : ",";
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, thousands) + (frac ? `${decimal}${frac}` : "");
};

const fill = (template: string, values: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole);

/** Menggabungkan kata-kata dari `src/content/pricing.ts` dengan angka dari backend menjadi kolom siap render. */
export function buildPlanColumns(
  pricing: PublishedPricing,
  copy: PricingCopy,
): { plans: PricingPlan[]; addOn: TokenAddOn | null; note: string } {
  const count = (n: number) => formatCredits(n, copy.thousands);
  const note =
    pricing.ppnBps === null ? copy.noteNoRate : fill(copy.note, { pct: count(pricing.ppnBps / 100) });
  const plans = pricing.plans.map((plan): PricingPlan => {
    const words = copy[plan.id];
    const total = plan.id === "annual" ? `${copy.currency} ${formatIdr(plan.periodTotalIdr)}` : undefined;
    const was = plan.listTotalIdr === null ? undefined : `${copy.currency} ${formatIdr(plan.listTotalIdr)}`;
    let savings: string | undefined;
    if (plan.listTotalIdr !== null && plan.id === "annual") {
      savings = fill(copy.saveYear, {
        amount: formatIdr(plan.listTotalIdr - plan.periodTotalIdr),
        pct: String(plan.savePct),
      });
    } else if (plan.listTotalIdr !== null) {
      savings = fill(copy.savePct, { pct: String(plan.savePct) });
    }
    return {
      name: words.name,
      badge: plan.recommended ? copy.recommended : undefined,
      currency: copy.currency,
      price: formatIdr(plan.perMonthIdr),
      period: copy.period,
      billing: { text: words.billing, was, total },
      savings,
      features: [
        fill(words.credits, { credits: count(plan.credits) }),
        // `copy.features` hanya ada di halaman Indonesia: teks Super Admin dulu, lalu terjemahan situs, lalu bahasa Inggris
        ...plan.features.map((line, i) =>
          copy.features ? plan.featuresId?.[i]?.trim() || (copy.features[line] ?? line) : line,
        ),
      ],
      cta: { label: words.cta, href: `${copy.href}?plan=${plan.id}` },
    };
  });

  if (pricing.topups.length === 0) return { plans, addOn: null, note };
  const perCredit = pricing.topups.map((t) => t.priceIdr / t.credits);
  const sameRate = perCredit.every((r) => r === perCredit[0]);
  return {
    plans,
    note,
    addOn: {
      title: copy.addOn.title,
      body: copy.addOn.body,
      rate: sameRate ? fill(copy.addOn.rate, { rate: formatIdr(perCredit[0]) }) : undefined,
      options: pricing.topups.map((t) => ({
        credits: count(t.credits),
        price: `${copy.currency} ${formatIdr(t.priceIdr)}`,
      })),
      unit: copy.addOn.unit,
    },
  };
}
