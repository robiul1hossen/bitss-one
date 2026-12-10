"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Files, Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatDate, getPaymentMethodLabel } from "@/utils/orderHelpers";
import { formatPrice } from "@/utils/formatPrice";
import RenewalStatusCell from "./RenewalStatusCell";

const PAGE_SIZE = 8;
const selectCls =
  "h-9 rounded-md border border-slate-200 bg-white px-2 text-xs text-slate-700";
const th = "text-[10px] uppercase tracking-wider whitespace-nowrap";

export default function RenewalDrawer({
  open,
  onOpenChange,
  order,
  renewals = [],
  currency = "€",
  onPay,
}) {
  const [q, setQ] = useState("");
  const [year, setYear] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(0);

  const years = useMemo(
    () => [
      ...new Set(renewals.map((r) => new Date(r.period_start).getFullYear())),
    ],
    [renewals],
  );

  const filtered = useMemo(
    () =>
      renewals.filter(
        (r) =>
          (!q || r.renewal_number.toLowerCase().includes(q.toLowerCase())) &&
          (year === "all" ||
            new Date(r.period_start).getFullYear() === Number(year)) &&
          (status === "all" ||
            (status === "paid" ? r.status === "paid" : r.status !== "paid")),
      ),
    [renewals, q, year, status],
  );

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pages - 1);
  const rows = filtered.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE,
  );
  const onFilter = (setter) => (e) => {
    setter(e.target.value);
    setPage(0);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto p-0 sm:max-w-3xl pt-6"
      >
        <SheetHeader className="border-b border-slate-100 p-5">
          <SheetTitle className="font-['Outfit'] text-xl font-black">
            Renewal Invoices
          </SheetTitle>
          <SheetDescription>
            {order?.product?.name} ·{" "}
            <span className="font-mono">#{order?.order_number}</span>
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-4 p-5">
          <div className="flex flex-wrap gap-2">
            <div className="relative min-w-40 flex-1">
              <Search
                size={14}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                value={q}
                onChange={onFilter(setQ)}
                placeholder="Search renewal no..."
                className="h-9 pl-8 text-xs"
              />
            </div>
            <select
              value={year}
              onChange={onFilter(setYear)}
              className={selectCls}
            >
              <option value="all">All years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <select
              value={status}
              onChange={onFilter(setStatus)}
              className={selectCls}
            >
              <option value="all">All status</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead className={th}>Renewal</TableHead>
                  <TableHead className={th}>Service period</TableHead>
                  <TableHead className={th}>Paid on</TableHead>
                  <TableHead className={th}>Method</TableHead>
                  <TableHead className={th}>Amount</TableHead>
                  <TableHead className={th}>Status</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="py-8 text-center text-xs text-slate-400"
                    >
                      No renewal found
                    </TableCell>
                  </TableRow>
                )}
                {rows.map((r) => (
                  <TableRow key={r.id} className="text-xs">
                    <TableCell className="whitespace-nowrap font-mono font-semibold">
                      {r.renewal_number}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-slate-600">
                      {formatDate(r.period_start)} → {formatDate(r.period_end)}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-slate-600">
                      {r.paid_at ? formatDate(r.paid_at) : "—"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-slate-600">
                      {r.payment_method
                        ? getPaymentMethodLabel(r.payment_method)
                        : "—"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap font-semibold">
                      {currency}
                      {formatPrice(r.amount)}
                    </TableCell>
                    <TableCell>
                      <RenewalStatusCell renewal={r} onPay={onPay} />
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/dashboard/renewals/${r.id}`}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold hover:bg-slate-50"
                      >
                        <Files size={12} className="text-slate-400" /> Invoice
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage === 0}
              onClick={() => setPage(safePage - 1)}
            >
              ← Prev
            </Button>
            <span className="text-xs text-slate-500">
              {filtered.length} results · Page {safePage + 1}/{pages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={safePage >= pages - 1}
              onClick={() => setPage(safePage + 1)}
            >
              Next →
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
