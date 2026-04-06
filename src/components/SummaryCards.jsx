function SummaryCards({ data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {/* 1. TOTAL PAID CARD */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden group">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-0 opacity-50 group-hover:scale-110 transition-transform"></div>

        <div className="flex justify-between items-start mb-4 relative z-10">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">
            Total Paid
          </h3>
          <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-600 shadow-sm">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
          </div>
        </div>
        <div className="relative z-10">
          <p className="text-3xl font-black text-slate-800">
            ₦{(data.totalPaid || 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* 2. PENDING FEES CARD */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -z-0 opacity-50 group-hover:scale-110 transition-transform"></div>

        <div className="flex justify-between items-start mb-4 relative z-10">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">
            Pending Fees
          </h3>
          <div className="bg-amber-100 p-2.5 rounded-xl text-amber-600 shadow-sm">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
          </div>
        </div>
        <div className="relative z-10">
          <p className="text-3xl font-black text-slate-800">
            ₦{(data.pendingFees || 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* 3. OVERDUE FEES CARD */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 rounded-bl-full -z-0 opacity-50 group-hover:scale-110 transition-transform"></div>

        <div className="flex justify-between items-start mb-4 relative z-10">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">
            Overdue
          </h3>
          <div className="bg-rose-100 p-2.5 rounded-xl text-rose-600 shadow-sm">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              ></path>
            </svg>
          </div>
        </div>
        <div className="relative z-10">
          <p className="text-3xl font-black text-slate-800">
            ₦{(data.overdue || 0).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SummaryCards;
