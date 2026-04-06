import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

function PaymentModal({ transaction, onClose, onSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState("card"); // 'card' or 'transfer'
  const [previewUrl, setPreviewUrl] = useState(null);
  const [cardNumber, setCardNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Clean up preview URL to prevent memory leaks
  useEffect(() => {
    return () => previewUrl && URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();

    if (paymentMethod === "transfer" && !previewUrl) {
      toast.error("Please upload your payment receipt.");
      return;
    }
    if (paymentMethod === "card" && cardNumber.replace(/\s/g, "").length < 16) {
      toast.error("Please enter a valid 16-digit card number.");
      return;
    }

    setIsProcessing(true);

    // Simulate network request delay for a realistic feel
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(transaction.id);
    }, 1500);
  };

  // Format card number with spaces automatically
  const handleCardInput = (e) => {
    const value = e.target.value.replace(/\s/g, "").replace(/[^0-9]/gi, "");
    const formatted = value.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted.substring(0, 19)); // Max 16 digits + 3 spaces
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
        {/* Header */}
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-black text-slate-800 tracking-tight">
            Complete Payment
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-red-500 transition-colors bg-white rounded-full p-1 shadow-sm"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <div className="p-6">
          {/* Transaction Summary */}
          <div className="bg-indigo-50 rounded-xl p-5 mb-6 border border-indigo-100/50">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">
              Payment For
            </p>
            <p className="font-bold text-slate-700 leading-tight mb-3">
              {transaction.description}
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-bold text-indigo-600">₦</span>
              <span className="text-3xl font-black text-indigo-700">
                {transaction.amount.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Payment Method Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => setPaymentMethod("card")}
              className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${paymentMethod === "card" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              Credit Card
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("transfer")}
              className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${paymentMethod === "transfer" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            >
              Bank Transfer
            </button>
          </div>

          <form onSubmit={handlePayment}>
            {/* Conditional UI: CARD INPUT */}
            {paymentMethod === "card" && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={handleCardInput}
                      className="w-full border-2 border-slate-200 rounded-xl p-3 pl-10 text-slate-700 font-medium focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                    />
                    <svg
                      className="w-5 h-5 text-slate-400 absolute left-3 top-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                      ></path>
                    </svg>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Expiry
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      maxLength="5"
                      className="w-full border-2 border-slate-200 rounded-xl p-3 text-slate-700 font-medium focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      CVV
                    </label>
                    <input
                      type="password"
                      placeholder="•••"
                      maxLength="3"
                      className="w-full border-2 border-slate-200 rounded-xl p-3 text-slate-700 font-medium focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Conditional UI: RECEIPT UPLOAD */}
            {paymentMethod === "transfer" && (
              <div className="animate-fade-in">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Upload Teller / Receipt
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Receipt Preview"
                      className="h-32 object-contain rounded"
                    />
                  ) : (
                    <>
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-3">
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
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                          ></path>
                        </svg>
                      </div>
                      <p className="text-sm font-bold text-slate-700">
                        Click or drag to upload
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        PNG, JPG up to 5MB
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full mt-8 bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-xl shadow-lg shadow-emerald-200 hover:-translate-y-1 transition-all duration-200 uppercase tracking-widest disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isProcessing ? "Processing..." : "Confirm Payment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;
