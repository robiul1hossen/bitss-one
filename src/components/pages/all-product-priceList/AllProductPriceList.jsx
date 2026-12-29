import { digitalProducts } from "@/data/AllProductPriceList/data";
import LedgerSection from "./LedgerSection";
import PriceTable from "./PriceTable";
import ProductRow from "./ProductRow";
import BundleSection from "./BundleSection";
import UsbSection from "./UsbSection";
import ValueSection from "./ValueSection";
import SalesNotes from "./SalesNotes";
import ServerProtectionSection from "./ServerProtectionSection";

export default function AllProductPriceList() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased pt-12 lg:pt-20">
      {/* Main */}
      <main className="mx-auto w-full max-w-306 px-4 sm:px-6 lg:px-8">
        <section className="border-b border-slate-300 py-8 sm:py-10 lg:py-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E7000B]">
            BITSS PRODUCT & LICENSING SCHEDULE
          </span>

          <h1 className="mt-2.5 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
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

        {/* Section F */}
        <LedgerSection
          number="06 / SECTION F"
          title="BITSS Server Protection — Individual & Enterprise"
          description="Flexible server security plans with 1-month, 6-month, and 12-month billing, plus volume tiers for enterprise fleets."
        >
          <ServerProtectionSection />
        </LedgerSection>
      </main>

      <footer className="mt-auto border-t border-slate-300 bg-white py-6">
        <div className="mx-auto flex max-w-306 flex-wrap items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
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
