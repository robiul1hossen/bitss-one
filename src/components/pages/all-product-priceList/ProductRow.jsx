import BuyButton from "./BuyButton";

export function formatMonthlyPrice(price) {
  const numeric = parseFloat(String(price).replace(/[^0-9.]/g, ""));
  if (Number.isNaN(numeric)) return null;
  return `€${(numeric / 12).toFixed(2)}`;
}

export default function ProductRow({ name, description, price, href }) {
  const monthlyPrice = formatMonthlyPrice(price);

  return (
    <tr className="border-b border-slate-200 last:border-b-slate-300">
      <td className="py-4 pr-3 align-middle">
        <span className="block text-sm font-semibold text-slate-900">
          {name}
        </span>
        {description && (
          <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
            {description}
          </span>
        )}
      </td>

      <td className="py-4 pl-3 text-right align-middle sm:pl-6">
        <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
          <div className="text-right">
            <span className="block whitespace-nowrap text-[15px] font-semibold tabular-nums text-slate-900">
              {price}
              <span className="ml-1 text-[11px] font-medium text-slate-500">
                / yr
              </span>
            </span>
            {monthlyPrice && (
              <span className="block whitespace-nowrap text-[11px] font-medium tabular-nums text-slate-500">
                {monthlyPrice} / mo
              </span>
            )}
          </div>
          {href && <BuyButton href={href} />}
        </div>
      </td>
    </tr>
  );
}
