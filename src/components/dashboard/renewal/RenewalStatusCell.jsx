import { getGraceDaysLeft, getRenewalState } from "./renewalData";

// Paid badge | Under review badge | Pay Now button (+ small hint)
export default function RenewalStatusCell({ renewal, onPay, showHint = true }) {
  const state = getRenewalState(renewal);

  if (state === "paid")
    return (
      <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-700">
        Paid
      </span>
    );

  if (state === "review")
    return (
      <span className="w-fit rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10.5px] font-bold text-sky-700">
        Under review
      </span>
    );

  const left = getGraceDaysLeft(renewal);
  return (
    <div className="flex flex-col items-start gap-0.5">
      <button
        onClick={() => onPay?.(renewal)}
        className="rounded-full bg-red-600 px-3.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-red-700"
      >
        Pay Now
      </button>
      {showHint && (
        <span
          className={`text-[10px] font-medium ${state === "overdue" ? "text-red-600" : "text-amber-600"}`}
        >
          {state === "overdue"
            ? "Overdue · inactive"
            : left === 0
              ? "Ends today"
              : `${left} day${left === 1 ? "" : "s"} left`}
        </span>
      )}
    </div>
  );
}
