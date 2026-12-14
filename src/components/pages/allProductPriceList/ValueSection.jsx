import { pillars } from "@/data/AllProductPriceList/data";

export default function ValueSection() {
  return (
    <>
      <p className="mb-7 text-[15px] leading-relaxed text-slate-600">
        <strong className="font-semibold text-slate-900">
          Superior cybersecurity. More features. Affordable prices.
        </strong>{" "}
        BITSS products are engineered to deliver advanced protection with
        comprehensive security features, passing structural distribution savings
        directly on to our customers.
      </p>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <div key={pillar.number} className="border-t-2 border-slate-900 pt-4">
            <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-[#E7000B]">
              {pillar.number}
            </span>
            <h3 className="mb-2 text-sm font-bold leading-snug text-slate-900">
              {pillar.title}
            </h3>
            <p className="text-[13px] leading-relaxed text-slate-600">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 border-l-[3px] border-[#E7000B] bg-slate-50 px-6 py-5">
        <span className="block text-[11px] font-bold tracking-wider text-[#E7000B]">
          BITSS CYBER SECURITY COMMITMENT
        </span>
        <p className="mt-1.5 text-base font-bold uppercase leading-snug tracking-wide text-slate-900 sm:text-lg">
          BITSS — MORE PROTECTION. MORE FEATURES. LESS COST.
        </p>
      </div>
    </>
  );
}
