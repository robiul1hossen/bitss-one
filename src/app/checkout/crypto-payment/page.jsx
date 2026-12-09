import CryptoCheckout from "@/components/pages/checkout/cryptoCheckout/CryptoCheckout";
import React, { Suspense } from "react";

export default function CryptoPayment() {
  return (
    <Suspense fallback={null}>
      <CryptoCheckout />
    </Suspense>
  );
}
