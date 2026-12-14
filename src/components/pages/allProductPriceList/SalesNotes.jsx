import { salesNotes } from "@/data/AllProductPriceList/data";

export default function SalesNotes() {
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
