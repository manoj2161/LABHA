import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/common/Logo";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (login(email, password)) navigate("/app/dashboard");
    else setError("Enter your email and password.");
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6F7F9] p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex justify-center">
          <Logo />
        </Link>
        <form onSubmit={submit} className="surface p-6 sm:p-8">
          <h1 className="display-font text-3xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-sm text-[#5A606E]">
            Sign in to continue to your LABHA workspace.
          </p>
          <label className="mt-7 block">
            <span className="label">Email address</span>
            <input
              className="field"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="mt-4 block">
            <span className="label">Password</span>
            <input
              className="field"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </label>
          {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
          <button className="btn-primary mt-6 w-full py-3">Login</button>
          <p className="mt-5 text-center text-xs text-[#5A606E]">
            New to LABHA?{" "}
            <Link className="font-semibold text-[#1E3A8A]" to="/register">
              Create an account
            </Link>
          </p>
        </form>
        <p className="mt-4 text-center text-[11px] text-[#737987]">
          Demo frontend authentication only — connect a backend for real
          accounts.
        </p>
      </div>
    </div>
  );
}
