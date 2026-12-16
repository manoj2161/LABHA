export default function SectionCard({ title, action, children, className = "" }) {
  return (
    <section className={`surface ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-[#DFE2E8] px-4 py-3.5">
          <h2 className="text-sm font-semibold">{title}</h2>
          {action}
        </div>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}