import logo from "../assets/logo.png";

export const Header = () => {
  return (
    <>
      <div className="h-[64px] border-b border-gray-200 flex justify-between items-center px-4">
        <div>
          <img src={logo} alt="logo" className="h-18" />
        </div>
        <div>
          <nav className="flex gap-6 text-[#69766F] text-xs font-semibold">
            <a className="hover:text-[#087F5B] " href="#">
              Home
            </a>
            <a className="hover:text-[#087F5B] " href="#">
              Features
            </a>
            <a className="hover:text-[#087F5B] " href="#">
              How It Works
            </a>
            <a className="hover:text-[#087F5B] " href="#">
              Benefits
            </a>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="text-xs hover:bg-[#F8FAFC] py-2 px-3">Login</button>
          <button className="text-xs font-semibold bg-[#087F5B] py-2 px-3 hover:bg-green-700 text-white">
            Get Started
          </button>
        </div>
      </div>
    </>
  );
};
