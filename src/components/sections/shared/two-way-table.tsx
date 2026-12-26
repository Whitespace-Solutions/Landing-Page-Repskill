import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

export type TwoWayTableData = {
  /** Judul kolom pertama, hanya untuk pembaca layar */
  topic: string;
  columns: [string, string];
  rows: { label: string; values: [string, string] }[];
};

/**
 * Dua pilihan dibandingkan dengan kata-kata, bukan centang (Enterprise: Subscription · Custom; Pricing: training · Repskill).
 * Kolom kedua yang disorot. Di bawah `md` tiap kolom menjadi satu kartu supaya tidak perlu digeser.
 */
export function TwoWayTable({ topic, columns, rows }: TwoWayTableData) {
  return (
    <>
      <Reveal className="mt-10 hidden overflow-hidden rounded-card border border-line bg-white md:block lg:mt-14">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th className="w-[18%] px-6 py-5">
                <span className="sr-only">{topic}</span>
              </th>
              {columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={cn("px-6 py-5 text-h3 text-brand-grey", i === 1 && "bg-brand-orange/10")}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-line align-top last:border-b-0">
                <th scope="row" className="px-6 py-5 text-sm font-semibold text-brand-charcoal">
                  {row.label}
                </th>
                {row.values.map((v, i) => (
                  <td key={v} className={cn("px-6 py-5 text-brand-grey", i === 1 && "bg-brand-orange/5")}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      <div className="mt-10 flex flex-col gap-4 md:hidden">
        {columns.map((c, i) => (
          <div
            key={c}
            className={cn("rounded-card border border-line p-6", i === 1 ? "bg-brand-linen" : "bg-white")}
          >
            <h3 className="text-h3">{c}</h3>
            <dl className="mt-4 flex flex-col gap-4">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="text-sm font-semibold text-brand-charcoal">{row.label}</dt>
                  <dd className="text-brand-grey">{row.values[i]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}
