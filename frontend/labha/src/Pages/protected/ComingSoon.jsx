// Shown for screens that are not built yet. Each one is replaced by its real page in a later stage.
export default function ComingSoon({ title }) {
  return (
    <div className="max-w-[1240px] mx-auto">
      <h1 className="font-display text-headline-lg">{title}</h1>
      <p className="text-body-md text-on-surface-variant mt-2">This screen is not built yet.</p>
    </div>
  )
}
