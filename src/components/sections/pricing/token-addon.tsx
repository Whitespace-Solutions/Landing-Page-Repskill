import type { TokenAddOn } from "@/content/pricing";

/** Baris di bawah paket: berapa harga credits tambahan. Tanpa tombol, karena belinya di dalam aplikasi (admin). */
export function TokenAddOnBar({ addOn }: { addOn: TokenAddOn }) {
  return (
    <section className="grid gap-6 rounded-panel border border-line bg-white p-6 sm:p-8 lg:px-10 xl:grid-cols-2 xl:items-center xl:gap-10">
      <div className="min-w-0">
        <h3 className="text-h3 text-brand-grey">{addOn.title}</h3>
        <p className="mt-2 text-pretty text-brand-charcoal">
          {addOn.rate && <strong className="text-brand-grey">{addOn.rate}. </strong>}
          {addOn.body}
        </p>
      </div>
      {/* Jumlah paketnya diatur di Super Admin (sampai 6): kolomnya patah ke baris baru bila tidak muat. Garis kiri kolom
          pertama jatuh di luar kotak ini, jadi yang terlihat hanya garis di antara kolom. */}
      <div className="min-w-0 sm:overflow-hidden">
        <dl className="divide-y divide-line border-y border-line sm:-ml-[1.3125rem] sm:grid sm:grid-cols-[repeat(auto-fit,minmax(10.5rem,1fr))] sm:gap-y-5 sm:divide-y-0 sm:border-y-0">
          {addOn.options.map((option) => (
            <div
              key={option.credits}
              className="flex flex-wrap items-baseline justify-between gap-x-3 py-3.5 sm:flex-col sm:gap-1 sm:border-l sm:border-line sm:py-1 sm:pl-5"
            >
              <dt className="font-semibold whitespace-nowrap text-brand-charcoal">
                {option.credits} {addOn.unit}
              </dt>
              <dd className="text-lg font-bold whitespace-nowrap text-brand-grey">{option.price}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
