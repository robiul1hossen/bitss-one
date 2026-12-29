import SectionRail from "./SectionRail";

export default function LedgerSection({
  number,
  title,
  description,
  children,
}) {
  return (
    <section className="grid grid-cols-1 items-start gap-6 border-b border-slate-200 py-9 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12 lg:py-11">
      <SectionRail number={number} title={title} description={description} />
      <div className="min-w-0">{children}</div>
    </section>
  );
}
