import { Fragment } from "react";
import { usbGroups } from "@/data/AllProductPriceList/data";
import BuyButton from "./BuyButton";
import PriceTable from "./PriceTable";

export default function UsbSection() {
  return (
    <PriceTable
      headings={["USB Hardware Edition & Capacity", "Retail Price (EUR)"]}
    >
      {usbGroups.map((group, i) => (
        <Fragment key={group?.number || i}>
          <tr>
            <td
              colSpan={2}
              className="border-b border-slate-300 bg-white pb-2 pt-6 first:pt-2"
            >
              <span className="mr-2 text-[10px] font-bold tracking-wider text-[#E7000B]">
                {group.number}
              </span>
              <span className="text-sm font-bold text-slate-900">
                {group.title}
              </span>
            </td>
          </tr>

          {group.products.map((product, i) => (
            <tr key={i || product.href} className="border-b border-slate-200">
              <td className="py-4 pr-3 text-[13px] font-medium text-slate-600">
                {product.capacity}
              </td>
              <td className="py-4 pl-3 text-right sm:pl-6">
                <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
                  <span className="whitespace-nowrap text-[15px] font-semibold tabular-nums text-slate-900">
                    {product.price}
                  </span>
                  <BuyButton href={product.href} />
                </div>
              </td>
            </tr>
          ))}
        </Fragment>
      ))}
    </PriceTable>
  );
}
