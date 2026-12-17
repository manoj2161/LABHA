import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/common/Logo";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    const result = await register(
      form.name.trim(),
      form.email.trim(),
      form.password,
    );

    setLoading(false);

    if (result.ok) {
      navigate("/app/dashboard");
    } else {
      setError(result.error);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F7F9] p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex justify-center">
          <Logo />
        </Link>

        <form onSubmit={submit} className="surface p-6 sm:p-8">
          <h1 className="display-font text-3xl font-semibold">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-[#5A606E]">
            Start building a clearer picture of your money.
          </p>

          <label className="mt-7 block">
            <span className="label">Your name</span>

            <input
              className="field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
              required
            />
          </label>

          <label className="mt-4 block">
            <span className="label">Email address</span>

            <input
              className="field"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="mt-4 block">
            <span className="label">Password</span>

            <input
              className="field"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Create a password"
              minLength={8}
              required
            />
          </label>

          {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-6 w-full py-3 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

          <p className="mt-5 text-center text-xs text-[#5A606E]">
            Already have an account?{" "}
            <Link className="font-semibold text-[#1E3A8A]" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
