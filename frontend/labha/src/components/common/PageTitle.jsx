export default function PageTitle({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A606E]">Personal Finance</p>
        <h1 className="display-font text-[30px] font-semibold leading-tight text-[#111318] sm:text-[36px]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-[#5A606E]">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}