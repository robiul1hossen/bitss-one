export default function PriceTable({
  children,
  headings = ["Product", "Price (EUR)"],
}) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-300">
            <th className="pb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              {headings[0]}
            </th>
            <th className="pb-3 pl-3 text-right text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 sm:pl-6">
              {headings[1]}
            </th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
