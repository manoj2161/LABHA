import { useEffect, useState } from "react";

function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`scroll-reveal ${direction} ${
        isVisible ? "visible" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
