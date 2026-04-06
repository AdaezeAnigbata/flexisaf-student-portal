/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import TransactionTable from "./components/TransactionTable";
import PaymentModal from "./components/PaymentModal";
import FeeChart from "./components/FeeChart";
import PaymentReminder from "./components/PaymentReminder";
import NewPaymentForm from "./components/NewPaymentForm";
import { Toaster, toast } from "react-hot-toast";

// ================= CONSTANTS =================
const initialSummary = { totalPaid: 450000, pendingFees: 50000, overdue: 0 };

const initialTransactions = [
  {
    id: 1,
    date: "2026-03-10",
    description: "Tuition Fee (Undergraduate)",
    amount: 450000,
    status: "Paid",
    semester: "First",
    year: "2025/2026",
    paymentType: "First Installment (50%)",
  },
  {
    id: 2,
    date: "2026-02-01",
    description: "Library & Research Fee",
    amount: 50000,
    status: "Pending",
    semester: "First",
    year: "2025/2026",
    paymentType: "Full Payment (100%)",
  },
];

const studentProfile = {
  Name: "Chioma Okeke",
  RegNo: "2022121001",
  Department: "Medicine & Surgery",
};

// =========== HELPERS ===========
const saveToStorage = (summary, transactions) => {
  localStorage.setItem("flexisaf_summary", JSON.stringify(summary));
  localStorage.setItem("flexisaf_transactions", JSON.stringify(transactions));
};

const markOverdue = (transactions) => {
  const today = new Date();
  return transactions.map((txn) => {
    const txnDate = new Date(txn.date);
    const diffDays = (today - txnDate) / (1000 * 60 * 60 * 24);
    if (txn.status === "Pending" && diffDays > 30) {
      return { ...txn, status: "Overdue" };
    }
    return txn;
  });
};

// ============ COMPONENT ============
function App() {
  // --- AUTH STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ regNo: "", password: "" });
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // --- DASHBOARD STATE ---
  const [summaryData, setSummaryData] = useState({
    totalPaid: 0,
    pendingFees: 0,
    overdue: 0,
  });
  const [transactionsData, setTransactionsData] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  const totalBilled =
    summaryData.totalPaid + summaryData.pendingFees + summaryData.overdue;
  const progressPercentage =
    totalBilled > 0
      ? Math.round((summaryData.totalPaid / totalBilled) * 100)
      : 0;

  // ====== LOAD DATA ======
  useEffect(() => {
    const savedSummary = localStorage.getItem("flexisaf_summary");
    const savedTransactions = localStorage.getItem("flexisaf_transactions");

    let transactions = savedTransactions
      ? JSON.parse(savedTransactions)
      : initialTransactions;
    transactions = markOverdue(transactions);
    const summary = savedSummary ? JSON.parse(savedSummary) : initialSummary;

    setSummaryData(summary);
    setTransactionsData(transactions);
  }, []);

  // ===== AUTH HANDLERS ======
  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginForm.regNo || !loginForm.password) {
      toast.error("Please enter your Registration Number and Password");
      return;
    }

    setIsAuthenticating(true);
    // Simulate network delay for premium feel
    setTimeout(() => {
      setIsAuthenticating(false);
      setIsLoggedIn(true);
      toast.success(`Welcome back, ${studentProfile.Name.split(" ")[0]}!`);
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginForm({ regNo: "", password: "" }); // Clear form
    toast.success("Successfully securely logged out.");
  };

  // ===== PAYMENT HANDLER ======
  const handlePaymentSuccess = (transactionId, newTransactionData = null) => {
    if (transactionId === "new" && newTransactionData) {
      if (!newTransactionData.amount || newTransactionData.amount <= 0) {
        toast.error("Invalid payment amount");
        return;
      }
      const exists = transactionsData.some(
        (txn) =>
          txn.description === newTransactionData.description &&
          txn.year === newTransactionData.year &&
          txn.semester === newTransactionData.semester,
      );
      if (exists) {
        toast.error("This fee already exists.");
        return;
      }

      const newTransaction = {
        ...newTransactionData,
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
        status: "Pending",
      };

      const updatedTransactions = [newTransaction, ...transactionsData];
      const updatedSummary = {
        ...summaryData,
        pendingFees: summaryData.pendingFees + newTransaction.amount,
      };

      setTransactionsData(updatedTransactions);
      setSummaryData(updatedSummary);
      saveToStorage(updatedSummary, updatedTransactions);

      toast.success("Invoice generated successfully!");
      setActiveTab("dashboard");
    } else {
      const paidFee = transactionsData.find((txn) => txn.id === transactionId);
      if (paidFee && paidFee.status !== "Paid") {
        const updatedTransactions = transactionsData.map((txn) =>
          txn.id === transactionId ? { ...txn, status: "Paid" } : txn,
        );
        const updatedSummary = {
          ...summaryData,
          totalPaid: summaryData.totalPaid + paidFee.amount,
          pendingFees: Math.max(0, summaryData.pendingFees - paidFee.amount),
        };

        setTransactionsData(updatedTransactions);
        setSummaryData(updatedSummary);
        saveToStorage(updatedSummary, updatedTransactions);
        toast.success("Payment successful!");
      }
    }
    setSelectedTransaction(null);
  };

  const handleResetApp = () => {
    if (!window.confirm("Are you sure you want to reset all data?")) return;
    setSummaryData(initialSummary);
    setTransactionsData(initialTransactions);
    saveToStorage(initialSummary, initialTransactions);
    setActiveTab("dashboard");
    toast.success("Dashboard reset complete!");
  };

  // ================= RENDER LOGIN SCREEN =================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 font-sans animate-fade-in relative overflow-hidden">
        <Toaster position="top-right" />
        {/* Background decorations */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 p-8 relative z-10">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200 flex items-center justify-center mb-4 transform -rotate-3">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">
              FlexiSAF Portal
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Student Fee Management
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Registration Number
              </label>
              <input
                type="text"
                placeholder="e.g. 2022121001"
                value={loginForm.regNo}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, regNo: e.target.value })
                }
                className="w-full border-2 border-slate-200 rounded-xl p-4 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold text-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
                className="w-full border-2 border-slate-200 rounded-xl p-4 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold text-slate-700"
              />
            </div>
            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-xl shadow-xl shadow-indigo-100 hover:-translate-y-1 active:scale-95 transition-all duration-200 uppercase tracking-widest mt-4 disabled:opacity-70 disabled:hover:translate-y-0 flex justify-center"
            >
              {isAuthenticating ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
                "Secure Sign In"
              )}
            </button>
          </form>

          <div className="mt-8 text-center bg-indigo-50 p-4 rounded-xl border border-indigo-100">
            <p className="text-xs font-bold text-indigo-800">Demo Login</p>
            <p className="text-[10px] text-indigo-600 mt-1 uppercase tracking-wider font-medium">
              Enter any credentials to continue.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ================= RENDER MAIN DASHBOARD =================
  return (
    <div className="min-h-screen bg-slate-50 pb-12 font-sans text-slate-900">
      <Navbar onLogout={handleLogout} />
      <Toaster position="top-right" />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 mt-4 animate-fade-in">
        {/* PROFILE */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-6 md:items-center justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 shrink-0 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-100 ring-4 ring-indigo-50">
              {studentProfile.Name.split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight leading-tight">
                Student Portal
              </h2>
              <p className="text-slate-500 mt-1 text-sm italic">
                Welcome back,{" "}
                <span className="font-bold text-indigo-600 not-italic">
                  {studentProfile.Name}
                </span>
              </p>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs w-full md:w-auto">
            <div className="flex justify-between md:block gap-4">
              <p className="mb-0 md:mb-1">
                <span className="text-slate-400 font-bold uppercase text-[9px] tracking-widest mr-2">
                  Reg No:
                </span>{" "}
                <span className="font-bold text-slate-700">
                  {studentProfile.RegNo}
                </span>
              </p>
              <p>
                <span className="text-slate-400 font-bold uppercase text-[9px] tracking-widest mr-2">
                  Dept:
                </span>{" "}
                <span className="font-bold text-slate-700">
                  {studentProfile.Department}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="flex space-x-8 border-b-2 border-slate-200 mb-10 overflow-x-auto whitespace-nowrap scrollbar-hide pb-1">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`pb-4 text-xs md:text-sm uppercase tracking-[0.2em] transition-all relative shrink-0 ${activeTab === "dashboard" ? "text-indigo-800 font-black" : "text-slate-400 font-bold hover:text-slate-600"}`}
          >
            My Dashboard
            {activeTab === "dashboard" && (
              <span className="absolute bottom-[-2px] left-0 w-full h-1 bg-indigo-600 rounded-full"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("payment")}
            className={`pb-4 text-xs md:text-sm uppercase tracking-[0.2em] transition-all relative shrink-0 ${activeTab === "payment" ? "text-indigo-800 font-black" : "text-slate-400 font-bold hover:text-slate-600"}`}
          >
            Payments
            {activeTab === "payment" && (
              <span className="absolute bottom-[-2px] left-0 w-full h-1 bg-indigo-600 rounded-full"></span>
            )}
          </button>
        </div>

        {/* DASHBOARD CONTENT */}
        {activeTab === "dashboard" ? (
          <div className="animate-fade-in">
            <PaymentReminder data={summaryData} />

            <div className="mb-10 bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-4">
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">
                    Clearance Progress
                  </p>
                  <p className="text-3xl md:text-4xl font-black text-slate-800">
                    {progressPercentage}%{" "}
                    <span className="text-base md:text-lg font-medium text-slate-400 tracking-normal">
                      Completed
                    </span>
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">
                    Total Billed
                  </p>
                  <p className="text-xl font-bold text-slate-700">
                    ₦{totalBilled.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-4 md:h-5 overflow-hidden p-1 shadow-inner">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-1000 ease-out shadow-sm"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            <SummaryCards data={summaryData} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
              <div className="lg:col-span-2">
                <TransactionTable
                  transactions={transactionsData}
                  onOpenModal={(txn) => setSelectedTransaction(txn)}
                />
              </div>
              <FeeChart data={summaryData} />
            </div>
          </div>
        ) : (
          <div className="animate-fade-in max-w-5xl mx-auto">
            <NewPaymentForm
              onProceedToPay={(draft) => handlePaymentSuccess("new", draft)}
            />
          </div>
        )}

        {/* RESET DEV BUTTON */}
        <div className="mt-20 text-center">
          {import.meta.env.DEV && (
            <button
              onClick={handleResetApp}
              className="text-[10px] text-slate-300 hover:text-red-400 transition-colors font-black tracking-[0.3em] uppercase border-b border-transparent hover:border-red-400 pb-1"
            >
              Dev Mode: Reset All Data
            </button>
          )}
        </div>
      </main>

      {selectedTransaction && (
        <PaymentModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

export default App;
