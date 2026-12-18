import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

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

  if (!EMAIL_PATTERN.test(values.email.trim())) {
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
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(values, mode);

    setErrors(validationErrors);
    setFormError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      const result = isLogin
        ? await login(values.email.trim(), values.password)
        : await register(
            values.name.trim(),
            values.email.trim(),
            values.password,
          );

      if (result.ok) {
        if (isLogin) {
          navigate("/dashboard", { replace: true });
        } else {
          navigate("/login", { replace: true });
        }
      } else {
        setFormError(result.error || "Authentication failed.");
      }
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-on-surface">
          {isLogin ? "Welcome back" : "Create your account"}
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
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
          className="rounded-lg bg-error-container px-3 py-2 text-sm text-error"
        >
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="h-11 w-full rounded-lg bg-primary text-sm font-semibold text-white transition hover:bg-primary/90 active:scale-[0.98] disabled:opacity-60"
      >
        {submitting ? "Please wait..." : isLogin ? "Log in" : "Register"}
      </button>
    </form>
  );
}

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const mode = location.pathname === "/register" ? "register" : "login";

  const switchTo = (nextMode) => {
    navigate(nextMode === "register" ? "/register" : "/login");
  };

  return (
    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-card shadow-xl shadow-slate-900/5 md:h-[44rem]">
      {/* Mobile Tabs */}
      <div className="grid grid-cols-2 border-b border-line md:hidden">
        <button
          type="button"
          onClick={() => switchTo("login")}
          className={`h-12 border-b-2 text-sm font-semibold transition-colors ${
            mode === "login"
              ? "border-primary text-primary"
              : "border-transparent text-muted"
          }`}
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => switchTo("register")}
          className={`h-12 border-b-2 text-sm font-semibold transition-colors ${
            mode === "register"
              ? "border-primary text-primary"
              : "border-transparent text-muted"
          }`}
        >
          Registration
        </button>
      </div>

      {/* Desktop Layout */}
      <div className="relative md:grid md:h-full md:grid-cols-2">
        {/* Form Area */}
        <div
          className={`min-w-0 p-6 sm:p-8 md:p-10 ${
            mode === "login"
              ? "md:col-start-2"
              : "md:col-start-1 md:row-start-1"
          }`}
        >
          <div className="mb-8 hidden md:block">
            <Logo />
          </div>

          <AuthForm key={mode} mode={mode} />
        </div>

        {/* Sliding Image Panel */}
        <div
          className={`absolute inset-y-0 left-0 z-10 hidden w-1/2 overflow-hidden md:block md:transition-transform md:duration-700 md:ease-in-out ${
            mode === "login" ? "md:translate-x-0" : "md:translate-x-full"
          }`}
        >
          <img
            src={authImage}
            alt="LABHA personal finance"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#06143a]/70 via-transparent to-[#06143a]/10" />

          <div className="absolute inset-x-0 bottom-0 z-10 p-8">
            <button
              type="button"
              onClick={() => switchTo(mode === "login" ? "register" : "login")}
              className="h-11 rounded-lg border border-white/80 bg-[#08245b]/60 px-8 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-primary active:scale-[0.98]"
            >
              {mode === "login" ? "Registration" : "Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
