"use client";

import { useState } from "react";
import {
  ENTERPRISE_PLANS,
  INDIVIDUAL_PLANS,
  VOLUME_TIERS,
} from "@/utils/serverProtection/data";
import BuyButton from "./BuyButton";
import PriceTable from "./PriceTable";

export default function ServerProtectionSection() {
  const [mode, setMode] = useState("individual");
  const [tierId, setTierId] = useState("1000");

  const activeTier =
    VOLUME_TIERS.find((t) => t.id === tierId) || VOLUME_TIERS[0];
  const plans = mode === "individual" ? INDIVIDUAL_PLANS : ENTERPRISE_PLANS;

  return (
    <div className="space-y-5">
      {/* Controls: Mode + Term (+ Server Count for Enterprise) */}
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        {/* Individual / Enterprise tabs */}
        <div className="inline-flex w-fit rounded-full border border-slate-200 bg-slate-50 p-1">
          {[
            { id: "individual", label: "Individual" },
            { id: "enterprise", label: "Enterprise" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                mode === item.id
                  ? "bg-[#E7000B] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Server Count selector for Enterprise */}
      {mode === "enterprise" && (
        <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Server Count
          </span>
          <div className="flex flex-wrap gap-1.5">
            {VOLUME_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setTierId(tier.id)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  tierId === tier.id
                    ? "border-[#E7000B] bg-[#E7000B] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Plans Table */}
      <PriceTable
        headings={[
          mode === "individual"
            ? "Server Protection Plan (Individual)"
            : `Server Protection Plan (${activeTier.label})`,
          "Action",
        ]}
      >
        {plans.map((plan) => {
          const baseMonthly =
            mode === "individual"
              ? plan.monthly
              : plan.tiers[activeTier.minQty];
          const isFree = baseMonthly === 0;

          return (
            <tr
              key={plan.id}
              className="border-b border-slate-200 last:border-b-slate-300"
            >
              <td className="py-4 pr-3 align-middle">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {plan.name}
                  </span>
                  {plan.recommended && (
                    <span className="border border-[#E7000B] bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E7000B]">
                      Recommended
                    </span>
                  )}
                </div>
                <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
                  {plan.tagline}
                </span>
                {mode === "enterprise" && (
                  <span className="mt-1 block text-[11px] font-medium text-slate-500">
                    {activeTier.label}
                  </span>
                )}
              </td>

              <td className="py-4 pl-3 text-right align-middle sm:pl-6">
                <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
                  <BuyButton
                    href={
                      mode === "enterprise"
                        ? `/contact?method=enterprise&count=${activeTier.minQty}&plan=${encodeURIComponent(plan.name)}#contact-form`
                        : `/contact?method=individual&plan=${encodeURIComponent(plan.name)}#contact-form`
                    }
                    label={isFree ? "Get Free Product" : "Get Price"}
                  />
                </div>
              </td>
            </tr>
          );
        })}
      </PriceTable>
    </div>
  );
}
