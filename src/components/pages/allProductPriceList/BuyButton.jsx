import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function BuyButton({ href, primary = false, label = "Buy Now" }) {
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
        {label}
        <ArrowUpRight className="ml-1 size-3.5" />
      </Link>
    </Button>
  );
}
