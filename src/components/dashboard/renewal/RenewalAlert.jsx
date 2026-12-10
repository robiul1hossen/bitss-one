import Link from "next/link";
import { AlarmClock, Clock, OctagonAlert } from "lucide-react";
import { formatDate } from "@/utils/orderHelpers";
import { getGraceDaysLeft, getRenewalState } from "./renewalData";

// `unpaid` = newest non-paid renewal invoice (or null). Backend creates it automatically when the package expires.
export default function RenewalAlert({ unpaid, onPay, onViewRenewals }) {
  if (!unpaid) return null;
  const state = getRenewalState(unpaid);
  const invoiceHref = `/dashboard/renewals/${unpaid.id}`;

  if (state === "review") {
    return (
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-sky-50 px-4 py-2.5">
        <div className="flex items-center gap-1.5 text-sm text-sky-700">
          <Clock size={15} className="shrink-0" />
          <p>Renewal payment ({unpaid.renewal_number}) is under review.</p>
        </div>
        <button
          onClick={onViewRenewals}
          className="shrink-0 rounded-full border border-sky-200 bg-white px-5 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
        >
          View Renewal
        </button>
      </div>
    );
  }

  const overdue = state === "overdue";
  const left = getGraceDaysLeft(unpaid);

  return (
    <div
      className={`mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-2.5 ${overdue ? "bg-red-50" : "bg-amber-100"}`}
    >
      <div
        className={`flex items-center gap-1.5 text-sm ${overdue ? "text-red-600" : "text-orange-600"}`}
      >
        {overdue ? (
          <OctagonAlert size={15} className="shrink-0" />
        ) : (
          <AlarmClock size={15} className="shrink-0" />
        )}
        <p>
          {overdue ? (
            <>
              Your package is inactive. Pay renewal invoice{" "}
              <span className="font-mono font-semibold">
                {unpaid.renewal_number}
              </span>{" "}
              to reactivate.
            </>
          ) : (
            <>
              Your package has expired. You can use it free until{" "}
              <span className="font-semibold">
                {formatDate(unpaid.grace_ends_at)}
              </span>{" "}
              (
              {left === 0
                ? "ends today"
                : `${left} day${left === 1 ? "" : "s"} left`}
              ). Pay to keep it active.
            </>
          )}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link
          href={invoiceHref}
          className="text-xs font-semibold text-slate-600 underline-offset-2 hover:underline"
        >
          View invoice
        </Link>
        <button
          onClick={() => onPay(unpaid)}
          className="rounded-full bg-red-600 px-5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
