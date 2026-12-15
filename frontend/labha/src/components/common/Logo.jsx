import logoImage from "../../assets/logo.png";

function Logo() {
  return (
    <div className="flex items-center">
      <img
        src={logoImage}
        alt="LABHA Logo"
        className="h-10 w-auto object-contain"
      />
    </div>
  );
}

export default Logo;
