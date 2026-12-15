function DashboardPreview() {
  return (
    <div className="bg-white border border-[#E8EEEB] rounded-xl p-4 sm:p-5 shadow-md flex flex-col gap-4">
      {/* First Row: Balance, Income and Expenses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Total Balance */}
        <div className="bg-[#087F5B] text-white rounded-lg p-4 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">Total Balance</span>

            <span className="px-2 py-1 rounded-full bg-[#DDF5EA] text-[#002115] text-xs">
              +12.4%
            </span>
          </div>

          <p className="text-2xl font-bold">₹2,45,680</p>

          <span className="text-sm">Across all your accounts</span>
        </div>

        {/* Income and Expenses */}
        <div className="grid grid-rows-2 gap-3">
          {/* Monthly Income */}
          <div className="bg-[#F8FAFC] border border-[#E8EEEB] rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="text-sm text-[#69766F]">Monthly Income</p>

              <p className="text-lg font-bold text-[#172B25]">₹1,12,500</p>
            </div>

            <div className="w-8 h-8 rounded-md bg-[#DDF5EA] text-[#002115] flex items-center justify-center">
              ↙
            </div>
          </div>

          {/* Monthly Expenses */}
          <div className="bg-[#F8FAFC] border border-[#E8EEEB] rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="text-sm text-[#69766F]">Monthly Expenses</p>

              <p className="text-lg font-bold text-[#172B25]">₹48,320</p>
            </div>

            <div className="w-8 h-8 rounded-md bg-[#FFEDEA] text-[#BA1A1A] flex items-center justify-center">
              ↗
            </div>
          </div>
        </div>
      </div>

      {/* Second Row: Spending Chart and Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        {/* Spending Overview */}
        <div className="sm:col-span-7 bg-[#F8FAFC] border border-[#E8EEEB] rounded-lg p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#172B25]">
              Spending Overview
            </h3>

            <div className="flex items-center gap-3 text-xs text-[#69766F]">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#087F5B]"></span>
                In
              </span>

              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#8EB3A0]"></span>
                Out
              </span>
            </div>
          </div>

          {/* Chart Bars */}
          <div className="grid grid-cols-6 gap-2 items-end h-24 pt-2">
            <div className="flex items-end justify-center gap-1 h-full">
              <div className="w-2 bg-[#087F5B] rounded-t-sm h-[72%]"></div>
              <div className="w-2 bg-[#8EB3A0] rounded-t-sm h-[42%]"></div>
            </div>

            <div className="flex items-end justify-center gap-1 h-full">
              <div className="w-2 bg-[#087F5B] rounded-t-sm h-[76%]"></div>
              <div className="w-2 bg-[#8EB3A0] rounded-t-sm h-[48%]"></div>
            </div>

            <div className="flex items-end justify-center gap-1 h-full">
              <div className="w-2 bg-[#087F5B] rounded-t-sm h-[80%]"></div>
              <div className="w-2 bg-[#8EB3A0] rounded-t-sm h-[38%]"></div>
            </div>

            <div className="flex items-end justify-center gap-1 h-full">
              <div className="w-2 bg-[#087F5B] rounded-t-sm h-[84%]"></div>
              <div className="w-2 bg-[#8EB3A0] rounded-t-sm h-[52%]"></div>
            </div>

            <div className="flex items-end justify-center gap-1 h-full">
              <div className="w-2 bg-[#087F5B] rounded-t-sm h-[86%]"></div>
              <div className="w-2 bg-[#8EB3A0] rounded-t-sm h-[41%]"></div>
            </div>

            <div className="flex items-end justify-center gap-1 h-full">
              <div className="w-2 bg-[#087F5B] rounded-t-sm h-[93%]"></div>
              <div className="w-2 bg-[#8EB3A0] rounded-t-sm h-[40%]"></div>
            </div>
          </div>
        </div>

        {/* Monthly Budget */}
        <div className="sm:col-span-5 bg-[#F8FAFC] border border-[#E8EEEB] rounded-lg p-4 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#172B25]">
              Monthly Budget
            </h3>

            <span className="text-sm font-semibold text-[#087F5B]">74%</span>
          </div>

          <div>
            <p className="text-lg font-bold text-[#172B25]">
              ₹48,320
              <span className="text-sm font-normal text-[#69766F]">
                {" "}
                / ₹65,000
              </span>
            </p>

            <div className="w-full h-2 rounded-full bg-[#E8EEEB] mt-2 overflow-hidden">
              <div className="h-full bg-[#087F5B] rounded-full w-[74%]"></div>
            </div>
          </div>

          <span className="text-sm text-[#087F5B]">₹16,680 remaining</span>
        </div>
      </div>

      {/* Third Row: Recent Transaction */}
      <div className="bg-[#F8FAFC] border border-[#E8EEEB] rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-[#E8EEEB] flex items-center justify-center">
            🍽
          </div>

          <span className="text-sm font-semibold text-[#172B25]">
            Swiggy Instamart
          </span>

          <span className="text-sm text-[#69766F]">• Food</span>
        </div>

        <span className="text-sm font-semibold text-[#172B25]">-₹1,480</span>
      </div>
    </div>
  );
}

export default DashboardPreview;
