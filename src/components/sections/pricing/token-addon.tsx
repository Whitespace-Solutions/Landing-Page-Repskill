import type { TokenAddOn } from "@/content/pricing";

/** Baris di bawah paket: berapa harga credits tambahan. Tanpa tombol, karena belinya di dalam aplikasi (admin). */
export function TokenAddOnBar({ addOn }: { addOn: TokenAddOn }) {
  return (
    <section className="grid gap-6 rounded-panel border border-line bg-white p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-10">
      <div>
        <h3 className="text-h3 text-brand-grey">{addOn.title}</h3>
        <p className="mt-2 text-pretty text-brand-charcoal">
          {addOn.rate && <strong className="text-brand-grey">{addOn.rate}. </strong>}
          {addOn.body}
        </p>
      </div>
      <dl className="flex flex-col divide-y divide-line border-y border-line sm:flex-row sm:divide-x sm:divide-y-0 sm:border-y-0">
        {addOn.options.map((option) => (
          <div
            key={option.credits}
            className="flex flex-1 items-baseline justify-between gap-3 py-3.5 sm:flex-col sm:gap-1 sm:px-5 sm:py-1 sm:first:pl-0 sm:last:pr-0"
          >
            <dt className="font-semibold whitespace-nowrap text-brand-charcoal">
              {option.credits} {addOn.unit}
            </dt>
            <dd className="text-lg font-bold whitespace-nowrap text-brand-grey">{option.price}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
