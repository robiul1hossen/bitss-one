// Dummy data + helpers. Replace DUMMY_RENEWALS / getRenewalById with real API calls later.
export const GRACE_DAYS = 7; // user can keep using the product 7 days after expiry, unpaid
export const FEE_RATE = 0.0947; // card / paypal processing fee (demo)
export const CRYPTO_DISCOUNT = 0.3; // SPUMP discount (demo)

export const PAYMENT_METHODS = [
  {
    id: "bank_transfer",
    label: "Bank Transfer",
    hint: "Manual, needs approval",
  },
  { id: "stripe", label: "Card / Stripe", hint: "Visa, Mastercard, Amex" },
  { id: "paypal", label: "Paypal", hint: "Pay with PayPal" },
  { id: "crypto", label: "Crypto", hint: "SPUMP, USFF, USDC" },
];

export const CRYPTO_TOKENS = [
  { id: "SPUMP", label: "SPUMP", badge: "30% OFF" },
  { id: "USFF", label: "USFF" },
  { id: "USDC", label: "USDC" },
];

const DAY = 86400000;
const addDays = (d, n) =>
  new Date(new Date(d).getTime() + n * DAY).toISOString();
const addYears = (d, n) => {
  const x = new Date(d);
  x.setFullYear(x.getFullYear() + n);
  return x.toISOString();
};

/** status from backend: "unpaid" | "pending" (bank, under review) | "paid"
 *  UI state: "paid" | "review" | "grace" (unpaid, still usable) | "overdue" (unpaid, product inactive) */
export function getRenewalState(r) {
  if (r.status === "paid") return "paid";
  if (r.status === "pending") return "review";
  return new Date(r.grace_ends_at).getTime() >= Date.now()
    ? "grace"
    : "overdue";
}

export function getGraceDaysLeft(r) {
  return Math.max(
    0,
    Math.ceil((new Date(r.grace_ends_at).getTime() - Date.now()) / DAY),
  );
}

// list is newest first -> first non-paid invoice is the one to pay / review
export const getUnpaidRenewal = (list = []) =>
  list.find((r) => r.status !== "paid") ?? null;

// ---------- dummy data (dates are relative to today so the demo always shows the "grace" state) ----------
const METHODS = ["stripe", "paypal", "crypto", "bank_transfer"];
const latestIssued = addDays(new Date().setHours(0, 0, 0, 0), -3); // auto-created 3 days ago = day after expiry

export const DUMMY_ORDER = {
  id: 77,
  order_number: "091226-7465",
  product: { name: "BITSS WAP - FOR JAVASCRIPT" },
  customer: {
    name: "Mohammad Robiul Hossen",
    email: "robiul99hossen@gmail.com",
    address: "Dharmapur, Fatikchhari, Bangladesh",
  },
  payTo: {
    name: "BFIN SASU",
    email: "support@boboshomail.com",
    reg: "53521773100012",
    address: "8 rue de Dublin, 34200, Sète, France",
  },
};

// newest first. n=9 unpaid (grace), n=8 paid LATE (5 days after start), rest paid on time
export const DUMMY_RENEWALS = Array.from({ length: 9 }, (_, i) => {
  const n = 9 - i;
  const start = addYears(latestIssued, -(9 - n));
  const paid = n !== 9;
  return {
    id: 1000 + n,
    renewal_number: `R-7465-${String(n).padStart(2, "0")}`,
    order_id: DUMMY_ORDER.id,
    order_number: DUMMY_ORDER.order_number,
    issued_at: start, // invoice auto-created by backend at expiry
    period_start: start, // always the day after old expiry, even if paid late
    period_end: addYears(start, 1),
    grace_ends_at: addDays(start, GRACE_DAYS),
    base_amount: 7.5,
    amount: 7.5 + (n % 3) * 0.4,
    status: paid ? "paid" : "unpaid",
    payment_method: paid ? METHODS[n % 4] : null,
    paid_at: paid ? addDays(start, n === 8 ? 5 : 0) : null,
  };
});

// the invoice page calls this with the id from the URL (/dashboard/renewals/1009)
export const getRenewalById = (id) =>
  DUMMY_RENEWALS.find((r) => r.id === Number(id)) ?? null;
