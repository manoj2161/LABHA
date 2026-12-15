import Logo from "../common/Logo";

function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home">
          <Logo />
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          <a
            href="#home"
            className="text-sm font-semibold text-gray-800 hover:text-green-700 transition-colors duration-200"
          >
            Home
          </a>

          <a
            href="#features"
            className="text-sm text-gray-500 hover:text-green-700 transition-colors duration-200"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-sm text-gray-500 hover:text-green-700 transition-colors duration-200"
          >
            How It Works
          </a>

          <a
            href="#benefits"
            className="text-sm text-gray-500 hover:text-green-700 transition-colors duration-200"
          >
            Benefits
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <a
            href="#login"
            className="px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            Login
          </a>

          <a
            href="#get-started"
            className="px-3 sm:px-4 py-2 text-sm font-semibold text-white bg-[#087F5B] hover:bg-green-800 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
