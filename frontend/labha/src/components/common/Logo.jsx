import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

// Reusable LABHA logo component
export default function Logo({ className = "h-9", to = "/" }) {
  return (
    <Link to={to} aria-label="LABHA home" className="inline-flex">
      <img src={logo} alt="LABHA" className={`${className} w-auto`} />
    </Link>
  );
}
