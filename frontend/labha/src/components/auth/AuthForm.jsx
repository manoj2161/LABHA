import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../common/Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import authImage from "../../assets/auth.png";

export default function AuthForm({ mode, switchTo }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const isRegister = mode === "register";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let result;

      if (isRegister) {
        if (form.password !== form.confirmPassword) {
          setError("Passwords do not match.");
          return;
        }

        result = await register(
          form.name.trim(),
          form.email.trim(),
          form.password,
        );
      } else {
        result = await login(form.email.trim(), form.password);
      }

      if (result.ok) {
        navigate("/dashboard", { replace: true });
      } else {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F6F8] p-4 sm:p-6">
      {/* Main Authentication Card */}
      <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#DFE2E8] bg-white shadow-sm md:h-[38rem]">
        {/* Mobile Login / Registration Switch */}
        <div className="flex justify-center gap-3 border-b border-[#DFE2E8] p-4 md:hidden">
          <button
            type="button"
            onClick={() => switchTo("login")}
            className={`rounded-lg px-6 py-2 text-sm font-semibold transition ${
              !isRegister
                ? "bg-[#203F88] text-white"
                : "bg-[#F1F3F7] text-[#5A606E]"
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => switchTo("register")}
            className={`rounded-lg px-6 py-2 text-sm font-semibold transition ${
              isRegister
                ? "bg-[#203F88] text-white"
                : "bg-[#F1F3F7] text-[#5A606E]"
            }`}
          >
            Registration
          </button>
        </div>

        {/* Desktop Sliding Panels */}
        <div className="relative min-h-[34rem] md:h-full md:min-h-0">
          {/* Login Form */}
          <section
            className={`relative z-10 w-full bg-white px-6 py-10 transition-transform duration-700 ease-in-out sm:px-10 md:absolute md:inset-y-0 md:left-0 md:w-1/2 md:px-10 md:py-10 ${
              isRegister ? "md:translate-x-full" : "md:translate-x-0"
            }`}
          >
            <div className="mx-auto flex h-full max-w-md flex-col justify-center">
              <Link to="/" className="mb-7 inline-flex">
                <Logo />
              </Link>

              <h1 className="font-display text-3xl font-semibold text-[#111318]">
                Welcome back
              </h1>

              <p className="mt-2 text-sm text-[#5A606E]">
                Log in to see your money at a glance.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#111318]">
                    Email
                  </span>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-lg border border-[#DFE2E8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#203F88] focus:ring-2 focus:ring-[#203F88]/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#111318]">
                    Password
                  </span>

                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-lg border border-[#DFE2E8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#203F88] focus:ring-2 focus:ring-[#203F88]/10"
                  />
                </label>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-[#203F88] py-3 text-sm font-semibold text-white transition hover:bg-[#19336F] disabled:opacity-60"
                >
                  {loading ? "Logging in..." : "Log in"}
                </button>
              </form>

              <p className="mt-4 text-center text-xs text-[#5A606E]">
                Demo account: demo@labha.app / demo1234
              </p>
            </div>
          </section>

          {/* Registration Form */}
          <section
            className={`relative z-10 w-full bg-white px-6 py-10 transition-transform duration-700 ease-in-out sm:px-10 md:absolute md:inset-y-0 md:left-0 md:w-1/2 md:px-10 md:py-10 ${
              isRegister ? "md:translate-x-full" : "md:translate-x-0"
            }`}
          >
            <div className="mx-auto flex h-full max-w-md flex-col justify-center">
              <Link to="/" className="mb-7 inline-flex">
                <Logo />
              </Link>

              <h1 className="font-display text-3xl font-semibold text-[#111318]">
                Create your account
              </h1>

              <p className="mt-2 text-sm text-[#5A606E]">
                It takes less than a minute.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#111318]">
                    Full name
                  </span>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-lg border border-[#DFE2E8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#203F88] focus:ring-2 focus:ring-[#203F88]/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#111318]">
                    Email
                  </span>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-lg border border-[#DFE2E8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#203F88] focus:ring-2 focus:ring-[#203F88]/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#111318]">
                    Password
                  </span>

                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className="w-full rounded-lg border border-[#DFE2E8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#203F88] focus:ring-2 focus:ring-[#203F88]/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#111318]">
                    Confirm password
                  </span>

                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    autoComplete="new-password"
                    required
                    className="w-full rounded-lg border border-[#DFE2E8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#203F88] focus:ring-2 focus:ring-[#203F88]/10"
                  />
                </label>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-[#203F88] py-3 text-sm font-semibold text-white transition hover:bg-[#19336F] disabled:opacity-60"
                >
                  {loading ? "Creating account..." : "Register"}
                </button>
              </form>
            </div>
          </section>

          {/* Sliding Image Panel */}
          <section
            className={`hidden md:absolute md:inset-y-0 md:left-0 md:flex md:w-1/2 md:overflow-hidden md:transition-transform md:duration-700 md:ease-in-out ${
              isRegister ? "md:translate-x-0" : "md:translate-x-full"
            }`}
          >
            <div className="absolute inset-0">
              <img
                src={authImage}
                alt="LABHA finance"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-[#203F88]/85" />
            </div>

            <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-10 text-center text-white">
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                {isRegister ? "Already have an account?" : "New to LABHA?"}
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">
                {isRegister
                  ? "Log in to pick up where you left off."
                  : "Create an account to track spending, budgets and settlements in one place."}
              </p>

              <button
                type="button"
                onClick={() => switchTo(isRegister ? "login" : "register")}
                className="mt-8 rounded-lg border border-white/60 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {isRegister ? "Login" : "Registration"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
