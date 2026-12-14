import { ShieldCheck, MoveDownLeft, MoveUpRight } from "lucide-react";

export const HeroSection = () => {
  return (
    <>
      <section className="h-[562px] flex gap-4 justify-between px-28 bg-[#F8FAFC]">
        {/* left div */}
        <div className="flex flex-col gap-2 py-8">
          <p className="flex  bg-[#DDF5EA] w-50 text-xs itmes-center justify-center gap-1 py-0.5 rounded-full font-medium">
            <ShieldCheck className="size-4" />{" "}
            <span> Personal Finance for India (₹)</span>
          </p>
          <h1 className="font-extrabold text-5xl text-[#172B25] mt-4">
            Take Control <br />
            of Your Money.
          </h1>
          <p className="text-sm text-[#728386] mt-4">
            Track your spending, manage your budgets, and make <br /> smarter
            financial decisions. Everything you need to <br />
            understand and improve your financial habits, in one place.
          </p>
          <div className="flex gap-2 mt-3">
            <button className="text-xs font-semibold bg-[#087F5B] py-2 px-3 hover:bg-green-700 text-white">
              Get Started - It's Free
            </button>
            <button className="text-xs font-semibold border border-gray-200 py-2 px-3 hover:bg-gray-100">
              Explore Features
            </button>
          </div>
          <p className="text-xs text-[#69766F] mt-3">
            Your money. Your insights. Your control.
          </p>
        </div>
        {/* Right div */}
        <div className="">
          <div className="bg-[#FFFFFF] border w-188 m-16 rounded-xl shadow-lg border-gray-200">
            <div className="flex justify-between p-4">
              {/* first box */}
              <div className="w-80 rounded-xl bg-[#087F5B] text-white">
                <p className="flex justify-between px-3 text-xs mt-3">
                  <span>Total Balance</span>{" "}
                  <span className="rounded-xl bg-[#DDF5EA] text-black p-0.5 px-1">
                    +12.4%
                  </span>
                </p>
                <p className="text-2xl font-semibold ml-3 mt-4 flex flex-col gap-3">
                  ₹2,45,680
                  <span className="text-xs font-normal mt-2">
                    Across all you accounts
                  </span>
                </p>
              </div>
              {/* second box */}
              <div className="w-96 flex flex-col gap-3">
                <div className="border border-gray-300 rounded-xl bg-[#F8FAFC] h-15 flex justify-between px-2 items-center">
                  <p className="text-[#808A6F] text-sm font-medium">
                    Monthly Income <br />{" "}
                    <span className="text-xl text-black font-semibold">
                      ₹1,12,500
                    </span>
                  </p>
                  <p className="bg-[#DDF5EA] rounded-lg p-1 text-[#002115]">
                    <MoveDownLeft className="size-5" />
                  </p>
                </div>
                <div className="border border-gray-300 rounded-xl bg-[#F8FAFC] h-15 flex justify-between px-2 items-center">
                  <p className="text-[#808A6F] text-sm font-medium">
                    Monthly Expenses <br />{" "}
                    <span className="text-xl text-black font-semibold">
                      ₹48,320
                    </span>
                  </p>
                  <p className="bg-[#FFEDEA] rounded-lg p-1 text-[#002115]">
                    <MoveUpRight className="size-5" />
                  </p>
                </div>
              </div>
            </div>
            {/* third box */}
            <div className=" flex justify-between mx-4">
              <div className="border rounded-xl border-gray-400 p-2 bg-[#F8FAFC] w-88">
                <div className="flex gap-8">
                  <span className="text-sm font-semibold ">
                    Spending Ovrview
                  </span>
                  <span className="flex items-center gap-1 text-sm ml-12">
                    <p className="bg-[#087F5B] rounded-full w-[1px] p-1.5"></p>
                    in
                  </span>
                  <span className="flex items-center gap-1 text-sm -ml-6">
                    <p className="bg-[#8EB3A0] rounded-full w-[1px] p-1.5"></p>
                    out
                  </span>
                </div>
                <div className="flex justify-center gap-12 mr-5">
                  <div className="relative h-28">
                    <div className="h-10 w-2 bg-[#087F5B] rounded-t-xl absolute bottom-3 "></div>
                    <div className="h-5 w-2 bg-[#8EB3A0] rounded-t-xl absolute bottom-3 ml-3"></div>
                  </div>
                  <div className="flex relative h-28">
                    <div className="h-15 w-2 bg-[#087F5B] rounded-t-xl absolute bottom-3 "></div>
                    <div className="h-10 w-2 bg-[#8EB3A0] rounded-t-xl absolute bottom-3 ml-3"></div>
                  </div>
                  <div className="flex relative h-28">
                    <div className="h-20 w-2 bg-[#087F5B] rounded-t-xl absolute bottom-3 left-"></div>
                    <div className="h-15 w-2 bg-[#8EB3A0] rounded-t-xl absolute bottom-3 ml-3"></div>
                  </div>
                  <div className="flex relative h-28">
                    <div className="h-20 w-2 bg-[#087F5B] rounded-t-xl absolute bottom-3 left-"></div>
                    <div className="h-10 w-2 bg-[#8EB3A0] rounded-t-xl absolute bottom-3 ml-3"></div>
                  </div>
                  <div className="flex relative h-28">
                    <div className="h-20 w-2 bg-[#087F5B] rounded-t-xl absolute bottom-3 left-"></div>
                    <div className="h-10 w-2 bg-[#8EB3A0] rounded-t-xl absolute bottom-3 ml-3"></div>
                  </div>
                  <div className="flex relative h-28">
                    <div className="h-5 w-2 bg-[#087F5B] rounded-t-xl absolute bottom-3 left-"></div>
                    <div className="h-10 w-2 bg-[#8EB3A0] rounded-t-xl absolute bottom-3 ml-3"></div>
                  </div>
                </div>
              </div>
              <div>
                Monthkly Budget 74% rs48,320 / rs 65,000 rs16.680 remaining
              </div>
            </div>
            <div>Swiggy Instamart food -rs1,480</div>
          </div>
        </div>
      </section>
    </>
  );
};
