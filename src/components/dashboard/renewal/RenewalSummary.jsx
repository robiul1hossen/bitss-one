"use client";
import Link from "next/link";
import { ChevronDown, Files, RefreshCw } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { formatDate } from "@/utils/orderHelpers";
import { formatPrice } from "@/utils/formatPrice";
import RenewalStatusCell from "./RenewalStatusCell";

const INLINE_LIMIT = 3;

export default function RenewalSummary({
  renewals = [],
  currency = "€",
  onViewAll,
  onPay,
}) {
  if (!renewals.length) return null;
  const latest = renewals[0];
  const paid = renewals.filter((r) => r.status === "paid");
  const paidTotal = paid.reduce((s, r) => s + Number(r.amount), 0);
  const unpaidCount = renewals.length - paid.length;

  return (
    <Collapsible
      defaultOpen
      className="group/rn mb-4 overflow-hidden rounded-xl border border-slate-200"
    >
      <CollapsibleTrigger asChild>
        <button className="flex w-full items-center justify-between gap-3 bg-slate-50 px-4 py-3 text-left hover:bg-slate-100/70">
          <div className="flex min-w-0 items-center gap-2.5">
            <RefreshCw size={16} className="shrink-0 text-red-500" />
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-slate-800">
                Renewed {paid.length}× · Total paid {currency}
                {formatPrice(paidTotal)}
                {unpaidCount > 0 && (
                  <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-600">
                    {unpaidCount} unpaid
                  </span>
                )}
              </p>
              <p className="truncate text-[11.5px] text-slate-500">
                Latest:{" "}
                <span className="font-mono">{latest.renewal_number}</span> ·{" "}
                {formatDate(latest.period_start)} →{" "}
                {formatDate(latest.period_end)}
              </p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-500">
            <span className="hidden sm:inline">
              Renewal invoices ({renewals.length})
            </span>
            <ChevronDown
              size={16}
              className="transition-transform group-data-[state=open]/rn:rotate-180"
            />
          </span>
        </button>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <ul className="divide-y divide-slate-100 border-t border-slate-200">
          {renewals.slice(0, INLINE_LIMIT).map((r) => (
            <li
              key={r.id}
              className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-2.5 text-xs sm:grid-cols-[1.1fr_2fr_0.8fr_auto_auto]"
            >
              <span className="font-mono font-semibold text-slate-800">
                {r.renewal_number}
              </span>
              <span className="order-last col-span-2 text-slate-500 sm:order-none sm:col-span-1">
                {formatDate(r.period_start)} → {formatDate(r.period_end)}
                {r.paid_at && <> · Paid on {formatDate(r.paid_at)}</>}
              </span>
              <span className="hidden font-semibold text-slate-700 sm:block">
                {currency}
                {formatPrice(r.amount)}
              </span>
              <RenewalStatusCell renewal={r} onPay={onPay} />
              <Link
                href={`/dashboard/renewals/${r.id}`}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Files size={12} className="text-slate-400" /> Invoice
              </Link>
            </li>
          ))}
        </ul>
        {renewals.length > INLINE_LIMIT && (
          <button
            onClick={onViewAll}
            className="w-full border-t border-slate-200 bg-white py-2.5 text-xs font-bold text-red-600 hover:bg-red-50"
          >
            View all {renewals.length} renewal invoices →
          </button>
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}
