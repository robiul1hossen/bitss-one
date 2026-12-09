"use client";

import { useState } from "react";
import { eur, eur0 } from "@/utils/serverProtection/eur";
import {
  ENTERPRISE_PLANS,
  FEATURE_ROWS,
  INDIVIDUAL_PLANS,
  TERMS,
  VOLUME_TIERS,
} from "@/utils/serverProtection/data";
import Link from "next/link";

function resolveTierForQty(qty) {
  if (!qty || qty < 1000) return null;
  if (qty >= 10000) return "10000";
  if (qty >= 6000) return "6000";
  if (qty >= 3000) return "3000";
  return "1000";
}

function buildSecondaryLine({ mode, plan, activeTier, qtyForCalc }) {
  if (mode === "individual") {
    if (plan.monthly === 0) return "Free forever";
    return null;
  }

  if (activeTier && qtyForCalc > 0) {
    return `${qtyForCalc.toLocaleString("en-IE")} servers`;
  }
  return "Set a server count above";
}

function SegButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-['Outfit',sans-serif] font-bold tracking-tight transition-colors cursor-pointer whitespace-nowrap ${
        active ? "bg-red-600 text-white" : "text-slate-700 hover:text-slate-900"
      }`}
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {children}
    </button>
  );
}

function CheckIcon({ className = "w-4 h-4 text-red-600" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 8.5L6.2 11.5L13 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MatrixCell({ value }) {
  if (value === true) {
    return (
      <span
        className="inline-flex items-center justify-center"
        aria-label="Included"
      >
        <CheckIcon />
      </span>
    );
  }
  if (value === false || value === undefined) {
    return (
      <span
        className="text-slate-300 font-medium select-none"
        aria-label="Not included"
      >
        —
      </span>
    );
  }
  if (typeof value === "object") {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-900 whitespace-nowrap">
        {value.check && <CheckIcon className="w-3.5 h-3.5 text-red-600" />}
        <span>{value.text}</span>
      </span>
    );
  }
  return null;
}

export default function ServerProtection2() {
  const [mode, setMode] = useState("individual");
  const [term, setTerm] = useState("1");
  const [tierId, setTierId] = useState("1000");
  const [useCustom, setUseCustom] = useState(false);
  const [customQty, setCustomQty] = useState("");

  const activeTierId = useCustom
    ? resolveTierForQty(Number(customQty))
    : tierId;
  const activeTier = VOLUME_TIERS.find((t) => t.id === activeTierId) || null;
  const qtyForCalc = useCustom
    ? Number(customQty) || 0
    : activeTier?.minQty || 0;
  const activeTerm = TERMS.find((t) => t.id === term);
  const plans = mode === "individual" ? INDIVIDUAL_PLANS : ENTERPRISE_PLANS;

  return (
    <section className="bg-slate-50 text-slate-900 px-4 sm:px-6 md:px-10 py-14 sm:py-16">
      <div className="max-w-4xl mx-auto text-center mb-8">
        <div className="mb-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-600 text-xs sm:text-[13px] font-['Outfit',sans-serif] font-bold tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            BITSS PS — Protect Servers (all servers including nodes)
          </span>
        </div>
        <h2
          className="font-['Outfit',sans-serif] font-black text-2xl sm:text-3xl md:text-4xl text-slate-900 tracking-tight"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Choose the plan that protects your servers
        </h2>
        <p className="mt-2.5 text-slate-500 text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto font-sans">
          100% On-Server Protection — malware scanning, SSL renewals, firewall
          &amp; DDoS defense, priced for a single box or a ten-thousand-server
          fleet.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Top control bar */}
        <div className="rounded-2xl bg-white border border-slate-200 px-4 sm:px-5 py-3 mb-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="w-7 h-7 rounded-lg bg-red-600 text-white font-['Outfit',sans-serif] font-black text-sm flex items-center justify-center shrink-0"
              style={{ fontFamily: "'Outfit', sans-serif" }}
              aria-hidden="true"
            >
              B
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span
                className="font-['Outfit',sans-serif] font-black text-sm sm:text-base text-slate-900 tracking-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                BITSS
              </span>
              <span className="text-xs sm:text-sm text-slate-500">
                Protect Servers — Licence Plans &amp; Feature Matrix
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-full border border-slate-200 p-1 bg-white">
              <SegButton
                active={mode === "individual"}
                onClick={() => setMode("individual")}
              >
                Individual
              </SegButton>
              <SegButton
                active={mode === "enterprise"}
                onClick={() => setMode("enterprise")}
              >
                Enterprise
              </SegButton>
            </div>

            <div className="inline-flex rounded-full border border-slate-200 p-1 bg-white">
              {TERMS.map((t) => (
                <SegButton
                  key={t.id}
                  active={term === t.id}
                  onClick={() => setTerm(t.id)}
                >
                  {t.label}
                  {t.discount > 0 && (
                    <span
                      className={`ml-1.5 ${term === t.id ? "text-white" : "text-red-600"}`}
                    >
                      save 10%
                    </span>
                  )}
                </SegButton>
              ))}
            </div>
          </div>
        </div>

        {/* Enterprise: server count selector */}
        {mode === "enterprise" && (
          <div className="mb-5 pt-1">
            <p className="text-center text-xs text-slate-500 mb-3">
              Select your licence commitment. One licence protects one server.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {VOLUME_TIERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setUseCustom(false);
                    setTierId(t.id);
                  }}
                  className={`px-4 py-1.5 rounded-full text-sm border transition-colors cursor-pointer ${
                    !useCustom && tierId === t.id
                      ? "border-red-600 text-red-600 bg-red-50 font-medium"
                      : "border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-400"
                  }`}
                >
                  {t.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setUseCustom(true)}
                className={`px-4 py-1.5 rounded-full text-sm border transition-colors cursor-pointer ${
                  useCustom
                    ? "border-red-600 text-red-600 bg-red-50 font-medium"
                    : "border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-slate-400"
                }`}
              >
                Custom
              </button>
            </div>

            {useCustom && (
              <div className="mt-4 flex flex-col items-center gap-1">
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={customQty}
                  onChange={(e) => setCustomQty(e.target.value)}
                  placeholder="Enter number of servers"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                  className="w-64 text-center bg-white border border-slate-300 rounded-md px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600"
                />
                {Number(customQty) > 0 && !activeTier && (
                  <p className="text-xs text-red-600">
                    Partner pricing starts at 1,000 servers — contact sales
                    below that.
                  </p>
                )}
                {activeTier && (
                  <p className="text-xs text-slate-500">
                    Priced at the {activeTier.label} tier.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Feature matrix card */}
        <div
          tabIndex={0}
          role="region"
          aria-label="BITSS Protect Servers licence plans and feature matrix"
          className="rounded-2xl bg-white border border-slate-200 overflow-x-auto focus:outline-none"
        >
          <table className="w-full min-w-235 border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-white w-[30%] px-6 py-6 align-top border-b border-r border-slate-200"
                >
                  <div
                    className="font-['Outfit',sans-serif] font-bold text-base text-slate-900"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Features
                  </div>
                  <p className="mt-1.5 text-xs font-normal text-slate-500 leading-relaxed max-w-65">
                    100% On-Server Protection — checks every visitor directly on
                    your server with zero third-party routing.
                  </p>
                </th>

                {plans.map((plan) => {
                  const isRec = !!plan.recommended;
                  const isEnterprise = mode === "enterprise";
                  const fmt = isEnterprise ? eur0 : eur;
                  const serverMultiplier = isEnterprise ? qtyForCalc : 1;

                  const priceMonthly =
                    mode === "individual"
                      ? plan.monthly
                      : activeTier
                        ? plan.tiers[activeTier.id]
                        : null;
                  const hasPrice =
                    priceMonthly !== null && priceMonthly !== undefined;
                  const isFree = hasPrice && priceMonthly === 0;
                  const hasDiscount =
                    hasPrice && !isFree && activeTerm.discount > 0;

                  const baseTermPrice = hasPrice
                    ? priceMonthly * activeTerm.months * serverMultiplier
                    : null;
                  const finalTermPrice = hasPrice
                    ? baseTermPrice * (1 - activeTerm.discount)
                    : null;
                  const effectiveMonthly = hasPrice
                    ? priceMonthly * (1 - activeTerm.discount)
                    : null;
                  const savedAmount = hasDiscount
                    ? baseTermPrice - finalTermPrice
                    : 0;

                  const termUnit = isEnterprise
                    ? activeTerm.months === 1
                      ? "/mo"
                      : ""
                    : activeTerm.months === 1
                      ? "/server/mo"
                      : "";

                  const secondaryLine = buildSecondaryLine({
                    mode,
                    plan,
                    activeTier,
                    qtyForCalc,
                  });

                  return (
                    <th
                      key={plan.id}
                      scope="col"
                      className={`px-4 py-5 align-top font-normal border-b ${
                        isRec
                          ? "border-t-2 border-x-2 border-red-600 border-b-slate-200 bg-white"
                          : "border-r border-slate-200 last:border-r-0 border-b-slate-200"
                      }`}
                    >
                      <div className="min-h-6 mb-1.5">
                        {isRec && (
                          <span
                            className="inline-block text-[10px] font-bold text-red-600 bg-red-50 border border-red-200 rounded-full px-2.5 py-0.5 tracking-wider uppercase font-['Outfit',sans-serif]"
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                          >
                            Recommended
                          </span>
                        )}
                      </div>

                      <div
                        className="font-['Outfit',sans-serif] font-bold text-base sm:text-lg text-slate-900 tracking-tight"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {plan.name}
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 leading-snug min-h-7.5">
                        {plan.tagline}
                      </p>

                      <div className="mt-3">
                        {/* 1. Base price, line-through */}
                        {hasDiscount && (
                          <div
                            className="text-xs font-medium text-slate-500 line-through leading-none mb-0.5"
                            style={{ fontVariantNumeric: "tabular-nums" }}
                          >
                            {fmt(baseTermPrice)}
                          </div>
                        )}

                        {/* 2. Discounted price, bold */}
                        <div className="flex flex-wrap items-baseline gap-x-1">
                          <span
                            className="font-['Outfit',sans-serif] text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
                            style={{
                              fontFamily: "'Outfit', sans-serif",
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {!hasPrice ? "—" : fmt(finalTermPrice)}
                          </span>
                          <span className="text-[11px] text-slate-500 font-medium">
                            {termUnit}
                          </span>
                        </div>
                      </div>

                      {/* 3. Cost per server per month (Individual only) */}
                      {!isEnterprise &&
                        hasPrice &&
                        !isFree &&
                        activeTerm.months > 1 && (
                          <div
                            className="mt-1 text-[11px] text-slate-600 font-medium leading-snug"
                            style={{ fontVariantNumeric: "tabular-nums" }}
                          >
                            {eur(effectiveMonthly)}/server/mo
                          </div>
                        )}

                      {/* 4. Saved amount for the full term */}
                      {hasDiscount && (
                        <div
                          className="mt-1 text-[11px] text-slate-600 leading-snug"
                          style={{ fontVariantNumeric: "tabular-nums" }}
                        >
                          <span className="font-bold text-red-600">
                            (saved {fmt(savedAmount)})
                          </span>{" "}
                          in total
                        </div>
                      )}

                      {/* Free forever / enterprise server count line */}
                      {secondaryLine && (
                        <div className="mt-1 text-[11px] text-slate-500 leading-snug">
                          {secondaryLine}
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {FEATURE_ROWS.map((row) => (
                <tr
                  key={row.title}
                  className="hover:bg-slate-50/60 transition-colors"
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-white px-6 py-3 text-xs font-normal border-b border-r border-slate-200"
                  >
                    <span className="font-medium text-slate-900">
                      {row.title}
                    </span>
                    {row.detail && (
                      <span className="text-slate-500"> {row.detail}</span>
                    )}
                  </th>

                  {plans.map((plan) => {
                    const isRec = !!plan.recommended;
                    return (
                      <td
                        key={plan.id}
                        className={`px-4 py-3 text-center border-b ${
                          isRec
                            ? "border-x-2 border-red-600 border-b-slate-200 bg-white"
                            : "border-r border-slate-200 last:border-r-0 border-b-slate-200"
                        }`}
                      >
                        <MatrixCell value={row.values[plan.id]} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td className="sticky left-0 z-10 bg-white px-6 py-4 text-[11px] text-slate-500 leading-relaxed border-r border-slate-200">
                  <span className="font-semibold text-slate-900">
                    Free 30-Day Premium Trial:
                  </span>{" "}
                  1 trial per server. Auto-reverts to Free at day 30 with zero
                  downtime.
                </td>

                {plans.map((plan) => {
                  const isRec = !!plan.recommended;
                  return (
                    <td
                      key={plan.id}
                      className={`px-4 py-4 text-center ${
                        isRec
                          ? "border-x-2 border-b-2 border-red-600 bg-white"
                          : "border-r border-slate-200 last:border-r-0"
                      }`}
                    >
                      <Link
                        href="/contact"
                        className={`inline-block w-full max-w-35 rounded-full py-2 px-4 text-xs font-['Outfit',sans-serif] font-bold tracking-tight transition-all active:scale-95 cursor-pointer ${
                          isRec
                            ? "bg-red-600 text-white hover:bg-red-700"
                            : "border border-slate-300 bg-white text-slate-900 hover:border-red-600 hover:text-red-600 hover:bg-red-50/40"
                        }`}
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        Get started
                      </Link>
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Enterprise spec panel */}
        {mode === "enterprise" && (
          <div className="max-w-6xl mx-auto pt-12 pb-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-10">
              <div className="border-l-2 border-red-600 pl-4">
                <h4 className="font-semibold text-sm text-slate-900 mb-3">
                  Volume structure
                </h4>
                <ul className="space-y-2 text-sm text-slate-500">
                  {VOLUME_TIERS.map((t) => (
                    <li key={t.id}>
                      <span className="text-slate-900">{t.label}:</span> partner
                      pays {t.partnerPct}% of retail, keeps a {t.marginPct}%
                      gross margin reselling at retail.
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-l-2 border-slate-200 pl-4">
                <h4 className="font-semibold text-sm text-slate-900 mb-3">
                  Payment terms
                </h4>
                <ul className="space-y-2 text-sm text-slate-500">
                  <li>
                    Minimum subscription: 1 month, billed monthly, 6-month or
                    12-month.
                  </li>
                  <li>1 &amp; 6-month payment: monthly price × term.</li>
                  <li>12-month payment: monthly price × 12, less 10%.</li>
                  <li>
                    Hosting partners may package and resell services per their
                    commercial agreement.
                  </li>
                </ul>
              </div>
              <div className="border-l-2 border-slate-200 pl-4">
                <h4 className="font-semibold text-sm text-slate-900 mb-3">
                  Mixing products
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Your licence commitment can be any mix of Standard, Standard +
                  SSL, Premium and Premium + SSL. The final bulk invoice is
                  calculated from your selected product mix and the volume tier
                  it qualifies for.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="text-center text-xs text-slate-500 pt-8">
          All plans include a 30-day money-back guarantee. Cancel anytime.
        </div>
      </div>
      {/*  */}
    </section>
  );
}
