import html2pdf from "html2pdf.js";
import { toast } from "react-hot-toast";

function TransactionTable({ transactions = [], onOpenModal }) {
  // Generate and download receipt as PDF
  const handleDownloadReceipt = (transaction) => {
    toast.loading("Generating official receipt...", { duration: 1500 });

    // Create a temporary DOM element for the receipt
    const receiptElement = document.createElement("div");

    // Sanitize filename (removes spaces & special characters)
    const safeFileName = transaction.description
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase();

    // Inject receipt HTML template (Your clean design, slightly centered!)
    receiptElement.innerHTML = `
      <div style="padding:40px;font-family:sans-serif;color:#1e293b;max-width:600px;margin:0 auto;">
        <h1 style="color:#4f46e5;border-bottom:2px solid #4f46e5;padding-bottom:10px;">
          Official Payment Receipt
        </h1>

        <p><strong>Portal:</strong> Student Fee Dashboard</p>
        <p><strong>Date:</strong> ${transaction.date}</p>
        <p><strong>Receipt ID:</strong> TXN-${transaction.id}</p>

        <div style="margin-top:20px;padding:15px;background:#f8fafc;border-radius:6px;border:1px solid #e2e8f0;">
          <p style="margin: 0 0 5px 0;"><strong>Session:</strong> ${transaction.year}</p>
          <p style="margin: 0 0 5px 0;"><strong>Semester:</strong> ${transaction.semester} Semester</p>
          <p style="margin: 0;"><strong>Payment Type:</strong> ${transaction.paymentType}</p>
        </div>

        <div style="margin-top:30px;padding:20px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">
          <h3 style="margin-top:0;margin-bottom:10px;color:#1e293b;">
            Payment For: ${transaction.description}
          </h3>
          <h2 style="color:#059669;margin:0;font-size:24px;">
            ₦${transaction.amount.toLocaleString()}
          </h2>
        </div>

        <p style="margin-top:40px;font-size:12px;color:#64748b;text-align:center;">
          This is a computer-generated receipt. No signature is required.
        </p>
      </div>
    `;

    // Configure PDF export options
    const options = {
      margin: 0.5,
      filename: `receipt_${safeFileName}.pdf`, // Clean filename
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 }, // High quality rendering
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    // Generate and download PDF
    html2pdf()
      .set(options)
      .from(receiptElement)
      .save()
      .then(() => {
        toast.success("Receipt downloaded successfully!");
      });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8 animate-fade-in">
      {/* Table header */}
      <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h3 className="text-lg font-black text-slate-800">Payment History</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* Table headings */}
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">
              <th className="p-4 font-bold">Date</th>
              <th className="p-4 font-bold">Description</th>
              <th className="p-4 font-bold">Session</th>
              <th className="p-4 font-bold">Amount</th>
              <th className="p-4 font-bold">Status</th>
              <th className="p-4 font-bold text-center">Action</th>
            </tr>
          </thead>

          <tbody className="text-sm font-medium text-slate-700">
            {/* Empty state UI */}
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="py-12 text-center text-slate-500 bg-white"
                >
                  <p className="font-bold text-slate-600">
                    No transactions yet
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Your payment history will appear here.
                  </p>
                </td>
              </tr>
            ) : (
              // Render transaction rows
              transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors"
                >
                  {/* Date */}
                  <td className="p-4 text-slate-500 whitespace-nowrap">
                    {transaction.date}
                  </td>

                  {/* Description */}
                  <td className="p-4 font-bold text-slate-800">
                    {transaction.description}
                  </td>

                  {/* Session info */}
                  <td className="p-4 text-xs text-slate-500">
                    <span className="block font-bold text-slate-700">
                      {transaction.year}
                    </span>
                    {transaction.semester} • {transaction.paymentType}
                  </td>

                  {/* Amount */}
                  <td className="p-4 font-black text-slate-800">
                    ₦{transaction.amount.toLocaleString()}
                  </td>

                  {/* Status badge */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 text-[10px] uppercase tracking-wider font-black rounded-full whitespace-nowrap ${
                        transaction.status === "Paid"
                          ? "bg-emerald-100 text-emerald-700"
                          : transaction.status === "Overdue"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>

                  {/* Action button */}
                  <td className="p-4 text-center">
                    {transaction.status === "Paid" ? (
                      <button
                        onClick={() => handleDownloadReceipt(transaction)}
                        className="text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors whitespace-nowrap flex items-center justify-center gap-1 mx-auto"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                          ></path>
                        </svg>
                        Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => onOpenModal(transaction)}
                        className="text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-lg transition-all hover:shadow-md hover:-translate-y-0.5 whitespace-nowrap mx-auto flex"
                      >
                        Pay Now
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;
