"use client";
import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/utils/orderHelpers";
import { formatPrice } from "@/utils/formatPrice";
import {
  CRYPTO_DISCOUNT,
  CRYPTO_TOKENS,
  FEE_RATE,
  PAYMENT_METHODS,
} from "./renewalData";

// Pays ONE specific renewal invoice. Used from: order card, drawer, table rows, invoice page.
export default function RenewModal({
  open,
  onOpenChange,
  renewal,
  currency = "€",
  onSubmit,
}) {
  const [method, setMethod] = useState("stripe");
  const [token, setToken] = useState("SPUMP");
  const [loading, setLoading] = useState(false);

  const price = useMemo(() => {
    const base = Number(renewal?.base_amount ?? 0);
    const fee =
      method === "stripe" || method === "paypal" ? base * FEE_RATE : 0;
    const discount =
      method === "crypto" && token === "SPUMP" ? base * CRYPTO_DISCOUNT : 0;
    return { base, fee, discount, total: base + fee - discount };
  }, [renewal, method, token]);

  if (!renewal) return null;

  const handlePay = async () => {
    setLoading(true);
    try {
      // TODO: call your pay-renewal API with the invoice id, then redirect (stripe/paypal/crypto) or show "submitted" (bank)
      await onSubmit?.({
        renewalId: renewal.id,
        method,
        token: method === "crypto" ? token : null,
        total: price.total,
      });
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-['Outfit'] text-xl font-black">
            Pay renewal invoice
          </DialogTitle>
          <DialogDescription>
            <span className="font-mono">{renewal.renewal_number}</span> · Order
            #{renewal.order_number}
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm">
          <Row
            label="Service period"
            value={`${formatDate(renewal.period_start)} → ${formatDate(renewal.period_end)}`}
            bold
          />
          <Row label="Pay before" value={formatDate(renewal.grace_ends_at)} />
          <p className="mt-2 text-[11px] leading-snug text-slate-500">
            Your service period always starts from{" "}
            {formatDate(renewal.period_start)}, even if you pay later.
          </p>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">
            Payment method
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`rounded-xl border p-3 text-left transition-colors ${method === m.id ? "border-red-500 bg-red-50" : "border-slate-200 hover:bg-slate-50"}`}
              >
                <p className="text-sm font-bold text-slate-800">{m.label}</p>
                <p className="text-[11px] text-slate-500">{m.hint}</p>
              </button>
            ))}
          </div>

          {method === "crypto" && (
            <div className="mt-2 grid grid-cols-3 gap-2">
              {CRYPTO_TOKENS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setToken(t.id)}
                  className={`relative rounded-xl border px-2 py-2.5 text-sm font-bold transition-colors ${token === t.id ? "border-sky-400 bg-sky-50 text-sky-800" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}
                >
                  {t.badge && (
                    <span className="absolute -top-2 left-2 rounded bg-emerald-600 px-1.5 text-[9px] font-bold text-white">
                      {t.badge}
                    </span>
                  )}
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm">
          <Row
            label="Renewal price"
            value={`${currency}${formatPrice(price.base)}`}
          />
          {price.fee > 0 && (
            <Row
              label="Processing fee"
              value={`${currency}${formatPrice(price.fee)}`}
            />
          )}
          {price.discount > 0 && (
            <Row
              label="SPUMP discount (30%)"
              value={`-${currency}${formatPrice(price.discount)}`}
              className="text-emerald-600"
            />
          )}
          <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2">
            <span className="font-semibold text-slate-700">Total</span>
            <span className="font-['Outfit'] text-xl font-black text-slate-900">
              {currency}
              {formatPrice(price.total)}
            </span>
          </div>
        </div>

        <Button
          onClick={handlePay}
          disabled={loading}
          className="h-11 w-full rounded-full bg-red-600 font-semibold hover:bg-red-700"
        >
          {loading
            ? "Please wait..."
            : method === "bank_transfer"
              ? "Submit payment request"
              : `Pay ${currency}${formatPrice(price.total)}`}
        </Button>
        <p className="text-center text-[11px] text-slate-400">
          {method === "bank_transfer"
            ? "Marked paid after admin approval"
            : "Secured · Encrypted · No hidden fees"}
        </p>
      </DialogContent>
    </Dialog>
  );
}

function Row({ label, value, bold, className = "" }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 py-0.5 ${className}`}
    >
      <span className="text-slate-500">{label}</span>
      <span
        className={
          bold
            ? "text-right font-bold text-slate-900"
            : "text-right font-medium text-slate-700"
        }
      >
        {value}
      </span>
    </div>
  );
}
