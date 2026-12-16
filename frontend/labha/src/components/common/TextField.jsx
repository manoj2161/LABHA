// A labelled input with an error message. Used by the login and registration forms.
export default function TextField({ label, error, ...inputProps }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink mb-1">{label}</span>
      <input
        {...inputProps}
        aria-invalid={!!error}
        className={`w-full h-11 px-3 rounded-lg bg-card border text-sm outline-none transition-colors
          focus:border-primary focus:ring-2 focus:ring-primary/20
          ${error ? 'border-error' : 'border-line'}`}
      />
      {error && <span className="block text-xs text-error mt-1">{error}</span>}
    </label>
  )
}
