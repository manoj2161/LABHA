import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

// A labelled input with an error message. Used by the login and registration forms.
export default function TextField({ label, error, ...inputProps }) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = inputProps.type === "password";

  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink mb-1">{label}</span>

      <div className="relative">
        <input
          {...inputProps}
          type={isPassword && showPassword ? "text" : inputProps.type}
          aria-invalid={!!error}
          className={`w-full h-11 ${
            isPassword ? "pr-11" : "pr-3"
          } pl-3 rounded-lg bg-card border text-sm outline-none transition-colors
            focus:border-primary focus:ring-2 focus:ring-primary/20
            ${error ? "border-error" : "border-line"}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink transition"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && <span className="block text-xs text-error mt-1">{error}</span>}
    </label>
  );
}
