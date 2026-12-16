import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import Logo from "../../components/common/Logo.jsx";
import TextField from "../../components/common/TextField.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import authImage from "../../assets/auth.png";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values, mode) {
  const errors = {};

  if (mode === "register" && !values.name.trim()) {
    errors.name = "Enter your name.";
  }

  if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  if (mode === "register" && values.confirm !== values.password) {
    errors.confirm = "Passwords do not match.";
  }

  return errors;
}

// Shared form for login and registration
function AuthForm({ mode }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === "login";

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validate(values, mode);

    setErrors(found);
    setFormError("");

    if (Object.keys(found).length > 0) return;

    setSubmitting(true);

    try {
      const result = isLogin
        ? await login(values.email, values.password)
        : await register(values.name.trim(), values.email, values.password);

      if (result.ok) {
        navigate("/dashboard");
      } else {
        setFormError(result.error);
      }
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <h1 className="font-display text-3xl">
          {isLogin ? "Welcome back" : "Create your account"}
        </h1>

        <p className="text-sm text-muted mt-1">
          {isLogin
            ? "Log in to see your money at a glance."
            : "It takes less than a minute."}
        </p>
      </div>

      {!isLogin && (
        <TextField
          label="Full name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
      )}

      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />

      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete={isLogin ? "current-password" : "new-password"}
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />

      {!isLogin && (
        <TextField
          label="Confirm password"
          name="confirm"
          type="password"
          autoComplete="new-password"
          value={values.confirm}
          onChange={handleChange}
          error={errors.confirm}
        />
      )}

      {formError && (
        <p
          role="alert"
          className="text-sm text-error bg-error-container rounded-lg px-3 py-2"
        >
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-11 rounded-lg bg-primary text-white text-sm font-semibold transition active:scale-[0.98] hover:bg-primary/90 disabled:opacity-60"
      >
        {submitting ? "Please wait…" : isLogin ? "Log in" : "Register"}
      </button>

      {isLogin && (
        <p className="text-xs text-muted text-center">
          Demo account: demo@labha.app / demo1234
        </p>
      )}
    </form>
  );
}

export default function AuthPage() {
  const [params, setParams] = useSearchParams();

  const mode = params.get("mode") === "register" ? "register" : "login";

  const switchTo = (next) => {
    setParams({ mode: next }, { replace: true });
  };

  const panel =
    "md:absolute md:inset-y-0 md:w-1/2 p-6 md:p-10 md:overflow-y-auto transition-[opacity,visibility] duration-500 motion-reduce:transition-none";

  const shown = "block md:opacity-100 md:visible md:delay-300";

  const hidden = "hidden md:block md:opacity-0 md:invisible";

  return (
    <div className="relative w-full max-w-4xl bg-card border border-line rounded-2xl overflow-hidden md:h-[38rem]">
      {/* Mobile tabs */}
      <div className="md:hidden grid grid-cols-2 border-b border-line">
        {["login", "register"].map((m) => (
          <button
            key={m}
            onClick={() => switchTo(m)}
            className={`h-12 text-sm font-semibold border-b-2 transition-colors ${
              mode === m
                ? "border-primary text-primary"
                : "border-transparent text-muted"
            }`}
          >
            {m === "login" ? "Login" : "Registration"}
          </button>
        ))}
      </div>

      {/* Login form */}
      <div
        className={`${panel} md:left-0 ${mode === "login" ? shown : hidden}`}
      >
        <div className="mb-8 hidden md:block">
          <Logo className="h-8" />
        </div>

        <AuthForm key="login" mode="login" />
      </div>

      {/* Registration form */}
      <div
        className={`${panel} md:left-1/2 ${
          mode === "register" ? shown : hidden
        }`}
      >
        <div className="mb-8 hidden md:block">
          <Logo className="h-8" />
        </div>

        <AuthForm key="register" mode="register" />
      </div>

      {/* Image sliding panel */}
      <div
        className={`hidden md:flex absolute inset-y-0 left-0 w-1/2 z-10
          items-end justify-center p-8 overflow-hidden
          transition-transform duration-700 ease-in-out
          motion-reduce:transition-none
          ${mode === "login" ? "translate-x-full" : "translate-x-0"}`}
      >
        {/* Background image */}
        <img
          src={authImage}
          alt="LABHA personal finance dashboard and financial management"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06143a]/70 via-transparent to-[#06143a]/10" />

        {/* Switch button */}
        <button
          onClick={() => switchTo(mode === "login" ? "register" : "login")}
          className="relative z-10 px-8 h-11 rounded-lg
            border border-white/80 bg-[#08245b]/60
            backdrop-blur-md text-white text-sm font-semibold
            transition hover:bg-white hover:text-primary
            active:scale-[0.98]"
        >
          {mode === "login" ? "Registration" : "Login"}
        </button>
      </div>
    </div>
  );
}
