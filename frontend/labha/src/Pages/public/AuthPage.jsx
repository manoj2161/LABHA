import { useSearchParams, useLocation } from "react-router-dom";
import AuthForm from "../../components/auth/AuthForm.jsx";

export default function AuthPage() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();

  const mode =
    params.get("mode") === "register" || location.pathname === "/register"
      ? "register"
      : "login";

  const switchTo = (next) => {
    setParams({ mode: next }, { replace: true });
  };

  return <AuthForm mode={mode} switchTo={switchTo} />;
}