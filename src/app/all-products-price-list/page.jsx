import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const digitalProducts = [
  {
    name: "BITSS WAP - Website Firewall",
    description: "Web application firewall & real-time intrusion protection",
    price: "€7.50",
    href: "/products/bitss-wap-for-wordpress",
  },
  {
    name: "BITSS WAP - JavaScript Protection",
    description: "Client-side script integrity & code protection",
    price: "€7.50",
    href: "/products/bitss-wap-for-javascript",
  },
  {
    name: "BITSS VWAR - WordPress",
    description: "Malware scanning & endpoint defence for WordPress",
    price: "€7.50",
    href: "/products/bitss-vwar-for-wordpress",
  },
  {
    name: "BITSS VWAR - Windows",
    description: "Real-time anti-malware protection for Windows devices",
    price: "€9.50",
    href: "/products/bitss-vwar-for-windows-device",
  },
  {
    name: "BITSS C - Contact Page Protection",
    description: "Automated spam & form abuse prevention",
    price: "€5.50",
    href: "/products/bitss-c-contact-form-protection",
  },
  {
    name: "BITSS USB Key Protection",
    description: "Software download for customer's existing USB key",
    price: "€2.95",
    href: "/products/bitss-vwar-usb-flash-memory-key-protection-self-installation",
  },
];

const bundleProducts = [
  {
    name: "BITSS WAP - Website Firewall",
    description: "Included standalone component",
    price: "€7.50",
  },
  {
    name: "BITSS VWAR - WordPress",
    description: "Included standalone component",
    price: "€7.50",
  },
  {
    name: "BITSS C - Contact Page Protection",
    description: "Included standalone component",
    price: "€5.50",
  },
];

const usbGroups = [
  {
    number: "01",
    title: "USB Flash Drive with BITSS USB Key Protection Installed (No VWAR)",
    products: [
      { capacity: "16GB Capacity", price: "€9.50", href: "/products/bitss-vwar-usb-flash-memory-key-protection" },
      { capacity: "32GB Capacity", price: "€11.50", href: "/products/bitss-vwar-usb-flash-memory-key-protection" },
      { capacity: "64GB Capacity", price: "€13.50", href: "/products/bitss-vwar-usb-flash-memory-key-protection" },
    ],
  },
  {
    number: "02",
    title: "USB Flash Drive with BITSS VWAR Pre-Installed (VWAR Only)",
    products: [
      { capacity: "16GB Only", price: "€19.50", href: "/products/bitss-vwar-usb-flash-memory-key-protection" },
    ],
  },
  {
    number: "03",
    title:
      "USB Flash Drive with BITSS VWAR + BITSS USB Key Protection Installed",
    products: [
      {
        capacity: "16GB Only",
        price: "€21.95",
        href: "/products/bitss-vwar-usb-flash-memory-key-protection",
      },
    ],
  },
];

const pillars = [
  {
    number: "01 / DIGITAL FULFILMENT",
    title: "Zero Delivery & Shipping Costs",
    description:
      "Online digital downloads are delivered electronically immediately after payment confirmation—eliminating freight charges.",
  },
  {
    number: "02 / LEAN DISTRIBUTION",
    title: "Zero Physical Packaging Overhead",
    description:
      "No retail boxes, discs, or physical packaging materials are required for digital licences.",
  },
  {
    number: "03 / DIRECT CHANNEL",
    title: "Direct-From-BITSS Distribution",
    description:
      "Purchase directly from BITSS without traditional retail intermediaries, passing structural savings directly to customers.",
  },
];

const salesNotes = [
  "Online digital products are delivered by download after payment confirmation.",
  "The €2.95 USB Key Protection download is for customers who already own a USB key.",
  "VWAR pre-installed USB products are available only in 16GB capacity, including the combined VWAR + USB Key Protection version.",
  "Physical USB products are separate offers; physical delivery/shipping is charged separately unless expressly included.",
  "Prices are proposed retail prices. Confirm VAT treatment, licence duration, packaging, preparation and warranty terms before publication.",
];

function BitssLogo() {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <svg
        width="28"
        height="32"
        viewBox="0 0 36 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M18 1L3 6.8V18.8C3 28.6 9.4 37.1 18 39.5C26.6 37.1 33 28.6 33 18.8V6.8L18 1Z"
          fill="#E7000B"
        />
        <path
          d="M18 4.8L6.5 9.3V18.7C6.5 26.5 11.5 33.4 18 35.5C24.5 33.4 29.5 26.5 29.5 18.7V9.3L18 4.8Z"
          stroke="white"
          strokeWidth="1.6"
        />
        <rect x="13.5" y="18.5" width="9" height="7" fill="white" />
        <path
          d="M15.3 18.5V16.3C15.3 14.8 16.5 13.6 18 13.6C19.5 13.6 20.7 14.8 20.7 16.3V18.5"
          stroke="white"
          strokeWidth="1.8"
        />
      </svg>

      <div className="flex flex-col">
        <span className="text-xl font-bold leading-none tracking-tight text-slate-900">
          BITSS
        </span>
        <span className="mt-1 text-[9px] font-bold tracking-[0.22em] text-[#E7000B]">
          CYBER SECURITY
        </span>
      </div>
    </div>
  );
}

function SectionRail({ number, title, description }) {
  return (
    <div className="lg:sticky lg:top-6">
      <span className="inline-block border-b-2 border-[#E7000B] pb-1.5 text-[11px] font-bold tracking-[0.16em] text-[#E7000B]">
        {number}
      </span>

      <h2 className="mt-3.5 text-xl font-bold leading-snug tracking-tight text-slate-900">
        {title}
      </h2>

      <p className="mt-2.5 text-[13px] leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}

function LedgerSection({ number, title, description, children }) {
  return (
    <section className="grid grid-cols-1 items-start gap-6 border-b border-slate-200 py-9 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12 lg:py-11">
      <SectionRail number={number} title={title} description={description} />
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function BuyButton({ href, primary = false }) {
  return (
    <Button
      asChild
      variant="outline"
      className={`h-auto rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
        primary
          ? "border-[#E7000B] bg-[#E7000B] text-white hover:border-[#C50009] hover:bg-[#C50009] hover:text-white"
          : "border-slate-300 bg-white text-slate-900 hover:border-[#E7000B] hover:bg-[#E7000B] hover:text-white"
      }`}
    >
      <Link href={href}>
        Buy Now
        <ArrowUpRight className="ml-1 size-3.5" />
      </Link>
    </Button>
  );
}

function PriceTable({ children, headings = ["Product", "Price (EUR)"] }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-120 border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-300">
            <th className="pb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              {headings[0]}
            </th>
            <th className="pb-3 pl-6 text-right text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              {headings[1]}
            </th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function ProductRow({ name, description, price, href }) {
  return (
    <tr className="border-b border-slate-200 last:border-b-slate-300">
      <td className="py-4 pr-3 align-middle">
        <span className="block text-sm font-semibold text-slate-900">
          {name}
        </span>
        {description && (
          <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
            {description}
          </span>
        )}
      </td>

      <td className="py-4 pl-6 text-right align-middle">
        <div className="flex items-center justify-end gap-3 whitespace-nowrap">
          <span className="text-[15px] font-semibold tabular-nums text-slate-900">
            {price}
          </span>
          {href && <BuyButton href={href} />}
        </div>
      </td>
    </tr>
  );
}

function BundleSection() {
  return (
    <PriceTable
      headings={["Pack Contents & Bundle Comparison", "Retail Price (EUR)"]}
    >
      {bundleProducts.map((product) => (
        <ProductRow key={product.name} {...product} />
      ))}

      <tr className="border-b border-slate-300">
        <td className="py-4 text-[13px] font-medium text-slate-500">
          Total if purchased separately
        </td>
        <td className="py-4 pl-6 text-right">
          <span className="text-sm font-medium tabular-nums text-slate-400 line-through">
            €20.50
          </span>
        </td>
      </tr>

      <tr className="border-b-2 border-slate-900 bg-slate-50">
        <td className="border-l-[3px] border-[#E7000B] py-5 pl-4">
          <span className="block text-[15px] font-bold text-slate-900">
            BITSS WEBSITE SECURITY PACK
          </span>
          <span className="mt-1 block text-xs font-medium text-slate-600">
            WAP + VWAR WordPress + BITSS C
          </span>
          <span className="mt-2 inline-block border border-emerald-700 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            Customer Saving: €3.00
          </span>
        </td>

        <td className="py-5 pl-4 pr-4 text-right">
          <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end">
            <div>
              <span className="block text-xl font-bold tabular-nums text-slate-900">
                €17.50
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                Combined Pack Price
              </span>
            </div>
            <BuyButton href="/products/bitss-advanced-web-database-security-pack" primary />
          </div>
        </td>
      </tr>
    </PriceTable>
  );
}

function UsbSection() {
  return (
    <PriceTable
      headings={["USB Hardware Edition & Capacity", "Retail Price (EUR)"]}
    >
      {usbGroups.map((group) => (
        <tbody key={group.number}>
          <tr>
            <td
              colSpan={2}
              className="border-b border-slate-300 bg-white pb-2 pt-6 first:pt-2"
            >
              <span className="mr-2 text-[10px] font-bold tracking-wider text-[#E7000B]">
                {group.number}
              </span>
              <span className="text-sm font-bold text-slate-900">
                {group.title}
              </span>
            </td>
          </tr>

          {group.products.map((product) => (
            <tr key={product.href} className="border-b border-slate-200">
              <td className="py-4 text-[13px] font-medium text-slate-600">
                {product.capacity}
              </td>
              <td className="py-4 pl-6 text-right">
                <div className="flex items-center justify-end gap-3 whitespace-nowrap">
                  <span className="text-[15px] font-semibold tabular-nums text-slate-900">
                    {product.price}
                  </span>
                  <BuyButton href={product.href} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      ))}
    </PriceTable>
  );
}

function ValueSection() {
  return (
    <>
      <p className="mb-7 text-[15px] leading-relaxed text-slate-600">
        <strong className="font-semibold text-slate-900">
          Superior cybersecurity. More features. Affordable prices.
        </strong>{" "}
        BITSS products are engineered to deliver advanced protection with
        comprehensive security features, passing structural distribution savings
        directly on to our customers.
      </p>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <div key={pillar.number} className="border-t-2 border-slate-900 pt-4">
            <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-[#E7000B]">
              {pillar.number}
            </span>
            <h3 className="mb-2 text-sm font-bold leading-snug text-slate-900">
              {pillar.title}
            </h3>
            <p className="text-[13px] leading-relaxed text-slate-600">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 border-l-[3px] border-[#E7000B] bg-slate-50 px-6 py-5">
        <span className="block text-[11px] font-bold tracking-wider text-[#E7000B]">
          BITSS CYBER SECURITY COMMITMENT
        </span>
        <p className="mt-1.5 text-base font-bold uppercase leading-snug tracking-wide text-slate-900 sm:text-lg">
          BITSS — MORE PROTECTION. MORE FEATURES. LESS COST.
        </p>
      </div>
    </>
  );
}

function SalesNotes() {
  return (
    <ul className="grid grid-cols-1 gap-x-9 sm:grid-cols-2">
      {salesNotes.map((note, index) => (
        <li
          key={index}
          className={`flex items-start gap-3 border-b py-3.5 text-[13px] leading-relaxed text-slate-600 ${
            index === 4 ? "border-slate-300 sm:col-span-2" : "border-slate-200"
          }`}
        >
          <span className="shrink-0 pt-0.5 text-[11px] font-bold tracking-wider text-[#E7000B]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{note}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-18 max-w-306 items-center justify-between gap-4 px-5 sm:px-8">
          <BitssLogo />

          <nav
            aria-label="Primary navigation"
            className="hidden h-18 items-stretch gap-7 lg:flex"
          >
            {[
              "Home",
              "Products",
              "Academy",
              "Bundle Offers",
              "Why BITSS",
              "Contact",
            ].map((item) => (
              <Link
                key={item}
                href="#"
                className={`inline-flex items-center border-b-2 pt-0.5 text-[13px] font-medium transition-colors ${
                  item === "Products"
                    ? "border-[#E7000B] font-semibold text-slate-900"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                {item}
              </Link>
            ))}
          </nav>

          <span className="shrink-0 text-[10px] font-bold tracking-wider text-slate-500 sm:text-[11px]">
            CURRENCY: EUR (€)
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto w-full max-w-306 px-5 sm:px-8">
        {/* Page heading */}
        <section className="border-b border-slate-300 py-10 sm:py-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E7000B]">
            BITSS PRODUCT & LICENSING SCHEDULE
          </span>

          <h1 className="mt-2.5 text-[28px] font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            BITSS — Complete Price List
          </h1>

          <p className="mt-3 max-w-195 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Online digital products, WordPress website protection pack, and
            pre-installed physical USB security drives. All figures listed are
            proposed retail prices in EUR (€).
          </p>
        </section>

        {/* Section A */}
        <LedgerSection
          number="01 / SECTION A"
          title="Online Digital Products — Individual Purchases"
          description="Standalone digital software licences delivered electronically upon payment confirmation."
        >
          <PriceTable headings={["Digital Product", "Online Price (EUR)"]}>
            {digitalProducts.map((product) => (
              <ProductRow key={product.name} {...product} />
            ))}
          </PriceTable>
        </LedgerSection>

        {/* Section B */}
        <LedgerSection
          number="02 / SECTION B"
          title="Online Digital Pack — WordPress Website Protection"
          description="Unified three-product WordPress security suite offered at a combined bundle retail rate."
        >
          <BundleSection />
        </LedgerSection>

        {/* Section C */}
        <LedgerSection
          number="03 / SECTION C"
          title="Physical USB Products"
          description="Pre-installed USB hardware security drives. Proposed retail prices shown exclude separate shipping charges."
        >
          <UsbSection />
        </LedgerSection>

        {/* Section D */}
        <LedgerSection
          number="04 / SECTION D"
          title="Why BITSS Online Prices Are So Affordable"
          description="Direct-to-customer digital distribution model eliminating intermediary markups."
        >
          <ValueSection />
        </LedgerSection>

        {/* Section E */}
        <LedgerSection
          number="05 / SECTION E"
          title="General Sales Notes"
          description="Distribution conditions, capacity restrictions, and retail publication guidelines."
        >
          <SalesNotes />
        </LedgerSection>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-300 bg-white py-6">
        <div className="mx-auto flex max-w-306 flex-wrap items-center justify-between gap-3 px-5 text-xs text-slate-500 sm:px-8">
          <span className="font-semibold text-slate-900">
            BITSS — Complete Price List
          </span>
          <span>
            All prices in EUR (€) · Direct Digital & Hardware Schedule
          </span>
        </div>
      </footer>
    </div>
  );
}
