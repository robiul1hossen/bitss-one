import React from "react";

export default function Header({
  order,
  paymentStatus,
  isCryptoPayment,
  crypto,
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4 mb-4 border-b border-gray-100">
      <div className="text-center sm:text-left">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-0.5">
          Invoice
        </h1>
        <p className="text-xs text-gray-500 font-mono">
          #{order?.order_number}
        </p>
      </div>
      <div className="flex flex-col items-center sm:items-end gap-1">
        <span
          className={`text-white px-3 py-1 text-xs font-bold rounded-full ${
            paymentStatus === "Paid" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {paymentStatus}
        </span>
        {isCryptoPayment && (
          <span className="text-[11px] text-gray-500">
            Paid with {crypto?.currency || "SPUMP"} on{" "}
            {crypto?.network || "Solana"}
          </span>
        )}
      </div>
    </div>
  );
}
