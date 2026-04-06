function PaymentReminder({ data }) {
  // 1. CRITICAL: Overdue State
  if (data.overdue > 0) {
    return (
      <div className="bg-rose-50 border border-rose-200 p-5 rounded-2xl mb-8 flex items-start gap-4 shadow-sm animate-fade-in">
        <div className="bg-rose-100 p-2 rounded-full text-rose-600 mt-0.5">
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
        <div>
          <h4 className="text-rose-800 font-bold text-lg">
            Action Required: Overdue Fees
          </h4>
          <p className="text-rose-600/90 text-sm mt-1">
            You have an outstanding balance of{" "}
            <span className="font-black">₦{data.overdue.toLocaleString()}</span>{" "}
            that has passed its deadline. Please clear this immediately to avoid
            portal restrictions.
          </p>
        </div>
      </div>
    );
  }

  // 2. WARNING: Pending State
  if (data.pendingFees > 0) {
    return (
      <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl mb-8 flex items-start gap-4 shadow-sm animate-fade-in">
        <div className="bg-amber-100 p-2 rounded-full text-amber-600 mt-0.5 relative">
          {/* A tiny pinging animation to draw the eye softly */}
          <span className="absolute top-0 right-0 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </span>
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
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            ></path>
          </svg>
        </div>
        <div>
          <h4 className="text-amber-800 font-bold text-lg">
            Upcoming Deadline
          </h4>
          <p className="text-amber-700/90 text-sm mt-1">
            You have a pending invoice of{" "}
            <span className="font-black">
              ₦{data.pendingFees.toLocaleString()}
            </span>
            . Please ensure this is settled before the end of the academic
            session.
          </p>
        </div>
      </div>
    );
  }

  // 3. SUCCESS: All Cleared
  return (
    <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl mb-8 flex items-start gap-4 shadow-sm animate-fade-in">
      <div className="bg-emerald-100 p-2 rounded-full text-emerald-600 mt-0.5">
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
      <div>
        <h4 className="text-emerald-800 font-bold text-lg">
          Financially Cleared
        </h4>
        <p className="text-emerald-600/90 text-sm mt-1">
          Excellent! You have ₦0.00 pending fees. You are in good standing for
          this academic session.
        </p>
      </div>
    </div>
  );
}

export default PaymentReminder;
