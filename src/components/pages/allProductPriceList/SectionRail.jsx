export default function SectionRail({ number, title, description }) {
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
