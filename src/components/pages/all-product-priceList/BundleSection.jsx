import { bundleProducts } from "@/data/AllProductPriceList/data";
import BuyButton from "./BuyButton";
import PriceTable from "./PriceTable";
import ProductRow, { formatMonthlyPrice } from "./ProductRow";

export default function BundleSection() {
  const separateYearly = "€20.50";
  const separateMonthly = formatMonthlyPrice(separateYearly);
  const packYearly = "€17.50";
  const packMonthly = formatMonthlyPrice(packYearly);

  return (
    <PriceTable
      headings={["Pack Contents & Bundle Comparison", "Retail Price (EUR)"]}
    >
      {bundleProducts.map((product) => (
        <ProductRow key={product.name} {...product} />
      ))}

      <tr className="border-b border-slate-300">
        <td className="py-4 pr-3 text-[13px] font-medium text-slate-500">
          Total if purchased separately
        </td>
        <td className="py-4 pl-3 text-right sm:pl-6">
          <span className="block whitespace-nowrap text-sm font-medium tabular-nums text-slate-400 line-through">
            {separateYearly} / yr
          </span>
          {separateMonthly && (
            <span className="block whitespace-nowrap text-[11px] font-medium tabular-nums text-slate-400 line-through">
              {separateMonthly} / mo
            </span>
          )}
        </td>
      </tr>

      <tr className="border-b-2 border-slate-900 bg-slate-50">
        <td className="border-l-[3px] border-[#E7000B] py-4 pl-3 pr-2 sm:py-5 sm:pl-4 sm:pr-3">
          <span className="block text-sm font-bold text-slate-900 sm:text-[15px]">
            BITSS WEBSITE SECURITY PACK
          </span>
          <span className="mt-1 block text-xs font-medium text-slate-600">
            WAP + VWAR WordPress + BITSS C
          </span>
          <span className="mt-2 inline-block border border-emerald-700 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            Customer Saving: €3.00
          </span>
        </td>

        <td className="py-4 pl-3 pr-3 text-right sm:py-5 sm:pl-4 sm:pr-4">
          <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
            <div className="text-right">
              <span className="block whitespace-nowrap text-lg font-bold tabular-nums text-slate-900 sm:text-xl">
                {packYearly}
                <span className="ml-1 text-xs font-semibold text-slate-500">
                  / yr
                </span>
              </span>
              {packMonthly && (
                <span className="block whitespace-nowrap text-xs font-semibold tabular-nums text-slate-600">
                  {packMonthly} / mo
                </span>
              )}
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                Combined Pack Price
              </span>
            </div>
            <BuyButton
              href="/products/bitss-advanced-web-database-security-pack"
              primary
            />
          </div>
        </td>
      </tr>
    </PriceTable>
  );
}
