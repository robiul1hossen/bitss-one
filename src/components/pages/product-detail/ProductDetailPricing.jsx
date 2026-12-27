"use client";
import { useState, useMemo } from "react";
import {
  Zap,
  ArrowRight,
  Tag,
  LogIn,
  Usb,
  Sparkles,
  Check,
} from "lucide-react";
import { useCountry } from "@/context/CountryContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { buildCheckoutParams } from "@/utils/buildCheckoutParams";
import { formatPrice } from "@/utils/formatPrice";
import Link from "next/link";

// ── Duration label ────────────────────────────────────────────────────────────
function durationLabel(months) {
  if (!months) return "One-time";
  if (months === 12) return "1 Year";
  if (months === 24) return "2 Years";
  if (months === 36) return "3 Years";
  return `${months} Months`;
}

// ── Savings badge ─────────────────────────────────────────────────────────────
function SavingsBadge({ discountType, discountAmount, currencySymbol }) {
  if (!discountAmount) return null;
  const type = discountType?.toLowerCase();
  if (type === "percent" || type === "percentage") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">
        <Tag size={9} /> Save {discountAmount}%
      </span>
    );
  }
  if (type === "flat") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">
        <Tag size={9} /> Save {currencySymbol}
        {discountAmount}
      </span>
    );
  }
  return null;
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ProductDetailPricing({
  product,
  selectedVariantId,
  onVariantChange,
}) {
  const { selectedCountry } = useCountry();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const currencySymbol = selectedCountry?.currency_icon
    ? new DOMParser().parseFromString(
        selectedCountry.currency_icon,
        "text/html",
      ).body.textContent
    : "$";

  // All pricing rows
  const allSubs = product?.subscriptions ?? [];

  const isUsb = product?.is_usb;
  const isRetailPack = Boolean(
    product?.name?.toLowerCase().includes("retail pack"),
  );

  // USB product pricing rows
  const usbPrices = isUsb ? allSubs : [];

  // Group USB prices by Variant (e.g. 16GB, 32GB, 64GB)
  const variantGroups = useMemo(() => {
    if (!product?.is_variant || !usbPrices.length) return null;

    const groupsMap = new Map();
    usbPrices.forEach((p) => {
      const vId = p.variant_id ?? "default";
      const vName =
        p.variant_name ||
        product.variants?.find((v) => v.id === p.variant_id)?.name ||
        `${vId}`;
      if (!groupsMap.has(vId)) {
        groupsMap.set(vId, {
          variantId: vId,
          variantName: vName,
          items: [],
          minPrice: Infinity,
        });
      }
      const g = groupsMap.get(vId);
      g.items.push(p);
      const price = Number(p.price_after_discount);
      if (price < g.minPrice) g.minPrice = price;
    });

    // Sort items within each variant: Best Value (highest unit count, e.g. 12 Keys) first, then ascending (1, 2, 3, 6...)
    groupsMap.forEach((group) => {
      if (group.items.length <= 1) return;
      const bestValueItem = group.items.reduce(
        (max, item) => (Number(item.unit) > Number(max.unit) ? item : max),
        group.items[0],
      );
      const otherItems = group.items
        .filter((item) => item.id !== bestValueItem.id)
        .sort((a, b) => Number(a.unit) - Number(b.unit));
      group.items = [bestValueItem, ...otherItems];
    });

    return Array.from(groupsMap.values());
  }, [product?.is_variant, product?.variants, usbPrices]);

  // Tab filter: defaults to the first variant (e.g. 16GB) - NO "All Capacities" tab
  const [activeVariantTab, setActiveVariantTab] = useState("");
  const currentTab =
    activeVariantTab ||
    (variantGroups?.[0] ? String(variantGroups[0].variantId) : "");

  const [selectedUsbId, setSelectedUsbId] = useState(() => {
    return usbPrices[0]?.id ?? null;
  });

  const activeUsb =
    usbPrices.find((p) => p.id === selectedUsbId) ?? usbPrices[0] ?? null;
  const usbHasDiscount =
    activeUsb?.discount_type && activeUsb?.discount_amount > 0;

  // Subscription / one-time products
  const subPrices = !isUsb ? allSubs : [];
  const isOneTime =
    !isUsb && subPrices.length > 0 && subPrices.every((s) => !s.duration);

  const [selectedSubId, setSelectedSubId] = useState(subPrices[0]?.id ?? null);
  const activeSub =
    subPrices.find((s) => s.id === selectedSubId) ?? subPrices[0] ?? null;

  const subFinalPrice = activeSub?.price_after_discount ?? null;
  const subOriginalPrice = activeSub?.original_price ?? null;
  const subHasDiscount =
    activeSub?.discount_type && activeSub?.discount_amount > 0;

  // Summary total
  const summaryTotal = isUsb ? activeUsb?.price_after_discount : subFinalPrice;

  const handleSelectUsb = (item) => {
    setSelectedUsbId(item.id);
    if (item.variant_id && onVariantChange) {
      onVariantChange(item.variant_id);
    }
  };

  const handleTabChange = (group) => {
    setActiveVariantTab(String(group.variantId));
    // Automatically select the first (Best Value) plan of this capacity if not already in this variant
    if (
      group.items.length > 0 &&
      !group.items.some((it) => it.id === selectedUsbId)
    ) {
      handleSelectUsb(group.items[0]);
    }
  };

  const handleGetProtected = () => {
    const checkoutUrl = `/checkout?${buildCheckoutParams(product, activeSub, activeUsb)}`;
    if (!isAuthenticated) {
      router.push(`/login?redirect=${encodeURIComponent(checkoutUrl)}`);
      return;
    }
    router.push(checkoutUrl);
  };

  if (!product) return null;

  return (
    <section
      id="pricing"
      className="py-16 sm:py-20 bg-slate-50 relative overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(220,38,38,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(220,38,38,.05) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-600 text-[11px] font-semibold tracking-wide uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Pricing & Plans
          </span>
          <h2
            className="font-outfit font-black text-slate-900 leading-none"
            style={{ fontSize: "clamp(28px,4vw,48px)" }}
          >
            CHOOSE YOUR <span className="text-red-600">PLAN</span>
          </h2>
          <p className="text-slate-500 text-[14px] mt-2.5 max-w-xl leading-relaxed">
            Select your preferred storage capacity and license keys. All drives
            come fully configured and plug-and-play ready.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          {/* LEFT COLUMN: Pricing Grids */}
          <div className="w-full">
            {/* ── Case 1: USB with Variants (16GB, 32GB, 64GB) ── */}
            {isUsb && variantGroups && variantGroups.length > 0 ? (
              <div>
                {/* Variant Selector Tabs (Capacity Only - NO "All Capacities") */}
                <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2 mb-8">
                  {variantGroups.map((group) => {
                    const isActive = currentTab === String(group.variantId);
                    return (
                      <button
                        key={group.variantId}
                        onClick={() => handleTabChange(group)}
                        className={`flex-1 min-w-32.5 py-3 px-4 rounded-xl text-center transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
                          isActive
                            ? "bg-red-600 text-white shadow-md shadow-red-600/20"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        }`}
                      >
                        <span className="font-outfit font-black text-[15px] sm:text-[16px]">
                          {group.variantName}
                        </span>
                        <span
                          className={`text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          From {currencySymbol}
                          {formatPrice(group.minPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Grouped Variant Sections */}
                <div className="flex flex-col gap-10">
                  {variantGroups
                    .filter((group) => currentTab === String(group.variantId))
                    .map((group) => (
                      <div
                        key={group.variantId}
                        className="bg-white/70 backdrop-blur-xs rounded-2xl border border-slate-200/80 p-4 sm:p-6 shadow-xs"
                      >
                        {/* Section Header */}
                        <div className="flex items-center justify-between flex-wrap gap-3 pb-4 mb-4 border-b border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
                              <Usb size={18} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-outfit text-[18px] sm:text-[20px] font-bold text-slate-900 leading-tight">
                                  {group.variantName} Storage Drive
                                </h3>
                                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                                  {group.items.length} Plans
                                </span>
                              </div>
                              <p className="text-[12px] text-slate-400 mt-0.5">
                                Select number of device license keys loaded on
                                this drive
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-[11px] text-slate-400 font-medium">
                              Starts from{" "}
                            </span>
                            <span className="font-outfit text-[16px] sm:text-[18px] font-black text-red-600">
                              {currencySymbol}
                              {formatPrice(group.minPrice)}
                            </span>
                          </div>
                        </div>

                        {/* Cards Grid under this variant */}
                        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                          {group.items.map((p) => {
                            const isSelected = p.id === selectedUsbId;
                            const hasDisco =
                              p.discount_type && p.discount_amount > 0;
                            const isBestValue = p.id === group.items[0]?.id;

                            return (
                              <button
                                key={p.id}
                                onClick={() => handleSelectUsb(p)}
                                className={`relative text-left p-3.5 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 w-full flex flex-col justify-between cursor-pointer ${
                                  isSelected
                                    ? "border-red-500 bg-white shadow-xl shadow-red-100/60 ring-2 ring-red-500/10"
                                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
                                }`}
                              >
                                {isBestValue && (
                                  <div className="absolute -top-2.5 sm:-top-3 left-2 sm:left-4 bg-slate-900 text-white text-[8px] sm:text-[9px] font-black tracking-widest uppercase px-2 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-md flex items-center gap-1">
                                    <Sparkles
                                      size={10}
                                      className="text-amber-400"
                                    />{" "}
                                    Best Value
                                  </div>
                                )}

                                <div className="flex items-start justify-between gap-1.5 mb-2 sm:mb-3">
                                  <div className="min-w-0 flex-1">
                                    <p className="text-[9px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                                      {group.variantName} Drive
                                    </p>
                                    <p className="font-outfit text-[13px] sm:text-[18px] lg:text-[20px] font-black text-slate-900 leading-tight mt-0.5 line-clamp-2">
                                      {p.unit}{" "}
                                      {Number(p.unit) === 1 ? "Key" : "Keys"}
                                    </p>
                                  </div>
                                  <div
                                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                      isSelected
                                        ? "border-red-500 bg-red-500"
                                        : "border-slate-300"
                                    }`}
                                  >
                                    {isSelected && (
                                      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white" />
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-baseline gap-1 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                                  <span className="font-outfit text-[18px] sm:text-[28px] lg:text-[32px] font-black text-slate-900 leading-none">
                                    {currencySymbol}
                                    {formatPrice(p.price_after_discount)}
                                  </span>
                                  {hasDisco && (
                                    <span className="text-[11px] sm:text-[14px] text-slate-400 line-through">
                                      {currencySymbol}
                                      {formatPrice(p.original_price)}
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mt-auto">
                                  <span className="text-[10px] sm:text-[11px] text-slate-400">
                                    one-time payment
                                  </span>
                                  {hasDisco && (
                                    <SavingsBadge
                                      discountType={p.discount_type}
                                      discountAmount={p.discount_amount}
                                      currencySymbol={currencySymbol}
                                    />
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ) : isUsb ? (
              // USB without variants: standard flat grid
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                {usbPrices.map((p) => {
                  const isSelected = p.id === selectedUsbId;
                  const hasDisco = p.discount_type && p.discount_amount > 0;
                  const cardLabel = `${p.unit} ${Number(p.unit) === 1 ? "Key" : "Keys"}`;

                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelectUsb(p)}
                      className={`relative text-left p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 w-full flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? "border-red-500 bg-white shadow-xl shadow-red-100/60"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1.5 mb-2 sm:mb-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                            Quantity
                          </p>
                          <p className="font-outfit text-[12.5px] sm:text-[18px] lg:text-[20px] font-black text-slate-900 leading-tight mt-0.5 line-clamp-2">
                            {cardLabel}
                          </p>
                        </div>
                        <div
                          className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? "border-red-500 bg-red-500"
                              : "border-slate-300"
                          }`}
                        >
                          {isSelected && (
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white" />
                          )}
                        </div>
                      </div>

                      <div className="flex items-baseline gap-1 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                        <span className="font-outfit text-[18px] sm:text-[28px] lg:text-[32px] font-black text-slate-900 leading-none">
                          {currencySymbol}
                          {formatPrice(p.price_after_discount)}
                        </span>
                        {hasDisco && (
                          <span className="text-[11px] sm:text-[14px] text-slate-400 line-through">
                            {currencySymbol}
                            {formatPrice(p.original_price)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mt-auto">
                        <span className="text-[10px] sm:text-[11px] text-slate-400">
                          one-time
                        </span>
                        {hasDisco && (
                          <SavingsBadge
                            discountType={p.discount_type}
                            discountAmount={p.discount_amount}
                            currencySymbol={currencySymbol}
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : subPrices.length > 0 && isOneTime ? (
              // One-time purchase (duration is null)
              <div className="bg-white rounded-2xl border-2 border-red-500 shadow-xl shadow-red-100/40 p-7">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
                      One-time Purchase
                    </p>
                    <h3 className="font-outfit text-[26px] font-black text-slate-900 mt-0.5">
                      Lifetime License
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                    <Zap size={22} className="text-red-500" />
                  </div>
                </div>
                {subFinalPrice != null && (
                  <div className="flex items-end gap-2 mb-2">
                    <span className="font-outfit text-[38px] font-black text-slate-900 leading-none">
                      {currencySymbol}
                      {formatPrice(subFinalPrice)}
                    </span>
                    {subHasDiscount && subOriginalPrice != null && (
                      <span className="text-[15px] text-slate-400 line-through mb-1">
                        {currencySymbol}
                        {formatPrice(subOriginalPrice)}
                      </span>
                    )}
                  </div>
                )}
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-[12px] text-slate-400">
                    one-time · no renewal
                  </p>
                  {subHasDiscount && (
                    <SavingsBadge
                      discountType={activeSub.discount_type}
                      discountAmount={activeSub.discount_amount}
                      currencySymbol={currencySymbol}
                    />
                  )}
                </div>
              </div>
            ) : (
              // Subscription (duration is set)
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                {subPrices.map((sub) => {
                  const isSelected = selectedSubId === sub.id;
                  const hasDisco = sub.discount_type && sub.discount_amount > 0;
                  const isPopular = hasDisco;

                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSubId(sub.id)}
                      className={`relative text-left p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 w-full flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? "border-red-500 bg-white shadow-xl shadow-red-100/60"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
                      }`}
                    >
                      {isPopular && (
                        <div className="absolute -top-2.5 sm:-top-3 left-2 sm:left-4 bg-red-600 text-white text-[8px] sm:text-[9px] font-black tracking-widest uppercase px-2 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-md">
                          ★ Best Value
                        </div>
                      )}
                      <div className="flex items-start justify-between gap-1.5 mb-2 sm:mb-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                            Duration
                          </p>
                          <p className="font-outfit text-[12.5px] sm:text-[18px] lg:text-[20px] font-black text-slate-900 leading-tight mt-0.5 line-clamp-2">
                            {durationLabel(sub.duration)}
                          </p>
                        </div>
                        <div
                          className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? "border-red-500 bg-red-500"
                              : "border-slate-300"
                          }`}
                        >
                          {isSelected && (
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white" />
                          )}
                        </div>
                      </div>

                      <div className="flex items-baseline gap-1 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                        <span className="font-outfit text-[18px] sm:text-[28px] lg:text-[32px] font-black text-slate-900 leading-none">
                          {currencySymbol}
                          {formatPrice(sub.price_after_discount)}
                        </span>
                        {hasDisco && sub.original_price != null && (
                          <span className="text-[11px] sm:text-[14px] text-slate-400 line-through">
                            {currencySymbol}
                            {formatPrice(sub.original_price)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mt-auto">
                        <span className="text-[10px] sm:text-[11px] text-slate-400">
                          {isRetailPack ? "per retail pack" : "per license"}
                        </span>
                        {hasDisco && (
                          <SavingsBadge
                            discountType={sub.discount_type}
                            discountAmount={sub.discount_amount}
                            currencySymbol={currencySymbol}
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Order Summary (Sticky) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden sticky top-24">
            <div className="h-1 w-full bg-linear-to-r from-red-600 via-red-500 to-amber-500" />
            <div className="p-6">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mb-1">
                Order Summary
              </p>
              <h3 className="font-outfit text-[18px] font-black text-slate-900 mb-5">
                {product.name}
              </h3>

              <div className="flex flex-col gap-3 pb-4 mb-4 border-b border-slate-100">
                {/* USB variant & key rows */}
                {isUsb && activeUsb && (
                  <>
                    {product.is_variant && (
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-slate-500">Storage Capacity</span>
                        <span className="font-semibold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded-md">
                          {activeUsb.variant_name}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-slate-500">Device Licenses</span>
                      <span className="font-semibold text-slate-800">
                        {activeUsb.unit}{" "}
                        {Number(activeUsb.unit) === 1 ? "Key" : "Keys"}
                      </span>
                    </div>
                  </>
                )}

                {isUsb && usbHasDiscount && activeUsb && (
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-emerald-600">
                      Discount (
                      {activeUsb.discount_type === "flat"
                        ? `${currencySymbol}${formatPrice(activeUsb.discount_amount)} off`
                        : `${activeUsb.discount_amount}% off`}
                      )
                    </span>
                    <span className="font-semibold text-emerald-600">
                      −{currencySymbol}
                      {formatPrice(
                        activeUsb.original_price -
                          activeUsb.price_after_discount,
                      )}
                    </span>
                  </div>
                )}

                {/* Subscription rows */}
                {!isUsb && activeSub?.duration && (
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-slate-500">Duration</span>
                    <span className="font-semibold text-slate-700">
                      {durationLabel(activeSub.duration)}
                    </span>
                  </div>
                )}
                {!isUsb && subHasDiscount && (
                  <>
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-slate-500">Original Price</span>
                      <span className="font-semibold text-slate-700">
                        {currencySymbol}
                        {formatPrice(subOriginalPrice)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-emerald-600">
                        Discount (
                        {activeSub.discount_type === "flat"
                          ? `${currencySymbol}${formatPrice(activeSub.discount_amount)} off`
                          : `${activeSub.discount_amount}% off`}
                        )
                      </span>
                      <span className="font-semibold text-emerald-600">
                        −{currencySymbol}
                        {formatPrice(subOriginalPrice - subFinalPrice)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Total */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[13px] font-semibold text-slate-700">
                  Total
                </span>
                <span className="font-outfit text-[26px] font-black text-slate-900 leading-none">
                  {summaryTotal != null
                    ? `${currencySymbol}${formatPrice(summaryTotal)}`
                    : "—"}
                </span>
              </div>

              {/* TODO: Remove this  maintenance block if BITSS VWAR Core (ID 125) is ready */}
              {product?.id === 125 ||
              product?.slug ===
                "bitss-vwar-core-enforced-protection-for-drive-c" ? (
                <>
                  <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[12px] leading-relaxed">
                    This product is under maintenance, so meanwhile please buy
                    <Link
                      className="cursor-pointer underline"
                      href="/products/bitss-vwar-full-metal-protection-for-drives-d-e-f"
                    >
                      {" "}
                      BITSS VWAR Full Metal Protection for your D:, E: and F:
                      drives.
                    </Link>
                  </div>
                  <button
                    onClick={() =>
                      router.push(
                        "/products/bitss-vwar-full-metal-protection-for-drives-d-e-f",
                      )
                    }
                    className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-semibold text-[12.5px] sm:text-[14px] transition-all duration-200 cursor-pointer shadow-sm shadow-red-200"
                  >
                    View Full Metal Protection <ArrowRight size={14} />
                  </button>
                </>
              ) : (
                <button
                  onClick={handleGetProtected}
                  className="flex items-center justify-center gap-2 w-full py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-semibold text-[12.5px] sm:text-[14px] transition-all duration-200 cursor-pointer shadow-sm shadow-red-200"
                >
                  {isAuthenticated ? (
                    <>
                      Proceed to Checkout <ArrowRight size={14} />
                    </>
                  ) : (
                    <>
                      Sign in to Checkout <LogIn size={14} />
                    </>
                  )}
                </button>
              )}
              <p className="text-center text-[11px] text-slate-400 mt-3">
                Contact us for custom enterprise pricing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
