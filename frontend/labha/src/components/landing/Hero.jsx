import DashboardPreview from "./DashboardPreview";

function Hero() {
  return (
    <section
      id="home"
      className="max-w-6xl mx-auto px-4 py-16 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      {/* Left Side */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        {/* Small Label */}
        <div className="self-start px-3 py-1 rounded-full bg-[#DDF5EA] text-[#002115] text-xs">
          Personal Finance for India (₹)
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-[#172B25] leading-tight">
          Take Control of Your Money.
        </h1>

        {/* Description */}
        <p className="text-base text-[#69766F] leading-7">
          Track your spending, manage your budgets, and make smarter financial
          decisions. Everything you need to understand and improve your
          financial habits, in one place.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#get-started"
            className="px-5 py-3 rounded-lg bg-[#087F5B] text-white text-sm font-semibold hover:bg-green-800 transition-colors duration-200"
          >
            Get Started – It's Free
          </a>

          <a
            href="#features"
            className="px-5 py-3 rounded-lg bg-white border border-[#E8EEEB] text-[#172B25] text-sm font-semibold hover:bg-gray-50 transition-colors duration-200"
          >
            Explore Features
          </a>
        </div>

        {/* Bottom Text */}
        <p className="text-xs text-[#69766F]">
          Your money. Your insights. Your control.
        </p>
      </div>

      {/* Right Side */}
      <div className="lg:col-span-7">
        <DashboardPreview />
      </div>
    </section>
  );
}

export default Hero;
