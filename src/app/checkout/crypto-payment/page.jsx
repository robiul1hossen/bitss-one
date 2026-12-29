import CryptoCheckout from "@/components/pages/checkout/crypto-checkout/CryptoCheckout";
import React, { Suspense } from "react";

export default function CryptoPayment() {
  return (
    <Suspense fallback={null}>
      <CryptoCheckout />
    </Suspense>
  );
}
