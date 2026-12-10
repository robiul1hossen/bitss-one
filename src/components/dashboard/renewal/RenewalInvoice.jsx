"use client";
import { useState } from "react";
import Link from "next/link";
import { AlarmClock, ArrowLeft, OctagonAlert } from "lucide-react";
import { formatDate, getPaymentMethodLabel } from "@/utils/orderHelpers";
import { formatPrice } from "@/utils/formatPrice";
import RenewModal from "./RenewModal";
import { getGraceDaysLeft, getRenewalState } from "./renewalData";

// Renewal invoice page body. Same look as the original invoice. `renewal` + `order` come from the URL id.
export default function RenewalInvoice({ renewal, order, currency = "€" }) {
  const [payOpen, setPayOpen] = useState(false);
  const state = getRenewalState(renewal);
  const paid = state === "paid";
  const left = getGraceDaysLeft(renewal);
  const fee = Math.max(0, Number(renewal.amount) - Number(renewal.base_amount));
  const lateDays = paid
    ? Math.round(
        (new Date(renewal.paid_at) - new Date(renewal.period_start)) / 86400000,
      )
    : 0;

  const statusBadge = {
    paid: "bg-emerald-500 text-white",
    review: "bg-sky-500 text-white",
    grace: "bg-amber-500 text-white",
    overdue: "bg-red-600 text-white",
  }[state];
  const statusLabel = {
    paid: "Paid",
    review: "Under review",
    grace: "Unpaid",
    overdue: "Overdue",
  }[state];

  return (
    <div className="mx-auto max-w-4xl px-4 py-40">
      <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
        <span>
          Home › Dashboard ›{" "}
          <span className="font-semibold text-red-600">Renewal Invoice</span>
        </span>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft size={13} /> Back to Orders
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h1 className="font-['Outfit'] text-2xl font-black text-slate-900">
              Renewal Invoice
            </h1>
            <p className="font-mono text-xs text-slate-400">
              #{renewal.renewal_number}
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${statusBadge}`}
          >
            {statusLabel}
          </span>
        </div>

        {/* same Pay Now as dashboard */}
        {(state === "grace" || state === "overdue") && (
          <div
            className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 ${state === "overdue" ? "bg-red-50" : "bg-amber-100"}`}
          >
            <div
              className={`flex items-center gap-1.5 text-sm ${state === "overdue" ? "text-red-600" : "text-orange-600"}`}
            >
              {state === "overdue" ? (
                <OctagonAlert size={15} />
              ) : (
                <AlarmClock size={15} />
              )}
              <p>
                {state === "overdue"
                  ? "Grace period ended. Your package is inactive until you pay."
                  : `Pay before ${formatDate(renewal.grace_ends_at)} (${left === 0 ? "ends today" : `${left} day${left === 1 ? "" : "s"} left`}) to avoid deactivation.`}
              </p>
            </div>
            <button
              onClick={() => setPayOpen(true)}
              className="rounded-full bg-red-600 px-6 py-2 text-xs font-semibold text-white hover:bg-red-700"
            >
              Pay Now
            </button>
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs sm:grid-cols-3">
          <Meta label="Invoice No" value={renewal.renewal_number} mono />
          <Meta label="Original Order No" value={order.order_number} mono />
          <Meta label="Issued Date" value={formatDate(renewal.issued_at)} />
          <Meta
            label="Service Period"
            value={`${formatDate(renewal.period_start)} → ${formatDate(renewal.period_end)}`}
          />
          <Meta
            label={paid ? "Paid On" : "Pay Before"}
            value={formatDate(paid ? renewal.paid_at : renewal.grace_ends_at)}
          />
          {paid && (
            <Meta
              label="Payment Method"
              value={getPaymentMethodLabel(renewal.payment_method)}
            />
          )}
        </div>
        {paid && lateDays > 0 && (
          <p className="mt-2 text-[11px] text-slate-500">
            Paid {lateDays} days after the period started. Your service period
            was not changed.
          </p>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Panel
            title="Invoiced To:"
            lines={[
              `Name: ${order.customer.name}`,
              `Billing Email: ${order.customer.email}`,
              `Address: ${order.customer.address}`,
            ]}
          />
          <Panel
            title="Pay To:"
            lines={[
              `Name: ${order.payTo.name}`,
              `Email: ${order.payTo.email}`,
              `Company Reg No: ${order.payTo.reg}`,
              `Address: ${order.payTo.address}`,
            ]}
          />
        </div>

        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-left text-[10px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="p-3">Product Name</th>
                <th className="p-3">Service Period</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-100">
                <td className="p-3 font-bold text-slate-800">
                  {order.product.name} (Renewal)
                </td>
                <td className="whitespace-nowrap p-3 text-slate-600">
                  {formatDate(renewal.period_start)} →{" "}
                  {formatDate(renewal.period_end)}
                </td>
                <td className="p-3 text-slate-600">12 month(s)</td>
                <td className="p-3 font-semibold">
                  {currency}
                  {formatPrice(renewal.base_amount)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="ml-auto mt-4 max-w-xs rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs">
          <Line
            label="Sub Total:"
            value={`${currency}${formatPrice(renewal.base_amount)}`}
          />
          {paid && (
            <Line
              label="Processing Fee:"
              value={`${currency}${formatPrice(fee)}`}
            />
          )}
          <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
            <span>{paid ? "Total Paid Amount:" : "Total Due:"}</span>
            <span>
              {currency}
              {formatPrice(paid ? renewal.amount : renewal.base_amount)}
            </span>
          </div>
          {!paid && (
            <p className="mt-1 text-[10px] text-slate-400">
              Processing fee / discount is calculated at payment.
            </p>
          )}
        </div>

        <p className="mt-6 text-xs italic text-red-600">
          If you need help with this invoice, please contact our BITSS Security
          Support Team.
        </p>
        <p className="mt-1 text-xs italic text-slate-400">
          Email: {order.payTo.email}
        </p>
        <p className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-400">
          Thank you for business with BITSS Security!
        </p>
      </div>

      <RenewModal
        open={payOpen}
        onOpenChange={setPayOpen}
        renewal={renewal}
        currency={currency}
      />
    </div>
  );
}

const Meta = ({ label, value, mono }) => (
  <div>
    <p className="font-semibold text-slate-400">{label}:</p>
    <p className={`font-bold text-slate-800 ${mono ? "font-mono" : ""}`}>
      {value}
    </p>
  </div>
);
const Panel = ({ title, lines }) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
    <h4 className="mb-1 text-sm font-bold text-slate-800">{title}</h4>
    {lines.map((l) => (
      <p key={l}>{l}</p>
    ))}
  </div>
);
const Line = ({ label, value }) => (
  <div className="flex justify-between py-0.5 text-slate-500">
    <span>{label}</span>
    <span>{value}</span>
  </div>
);
