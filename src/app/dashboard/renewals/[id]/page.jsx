// Put this at: app/dashboard/renewals/[id]/page.jsx   (URL: /dashboard/renewals/1009)
"use client";
import { useParams } from "next/navigation";
import RenewalInvoice from "@/components/dashboard/renewal/RenewalInvoice";
import {
  DUMMY_ORDER,
  getRenewalById,
} from "@/components/dashboard/renewal/renewalData";

export default function RenewalInvoicePage() {
  const { id } = useParams(); // different id -> different invoice data

  // TODO: replace with your API, e.g. useQuery(["renewal", id], () => api.get(`/renewals/${id}`))
  // API should return the renewal invoice + its original order (customer, product, pay-to)
  const renewal = getRenewalById(id);
  const order = DUMMY_ORDER;

  if (!renewal)
    return (
      <p className="p-10 text-center text-sm text-slate-500 ">
        Renewal invoice not found.
      </p>
    );
  return <RenewalInvoice renewal={renewal} order={order} currency="€" />;
}
