import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function FeeChart({ data }) {
  // Safely compute total billed amount
  const totalBilled =
    (data.totalPaid || 0) + (data.pendingFees || 0) + (data.overdue || 0);

  const chartData = {
    labels: ["Total Paid", "Pending Fees", "Overdue"],
    datasets: [
      {
        data: [data.totalPaid || 0, data.pendingFees || 0, data.overdue || 0],
        backgroundColor: ["#059669", "#f59e0b", "#ef4444"], // Emerald, Amber, Red
        borderWidth: 0,
        hoverOffset: 8,
        cutout: "75%",
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 20,
          font: { size: 12 },
          color: "#475569",
        },
      },
      tooltip: {
        backgroundColor: "#1e293b",
        padding: 10,
        callbacks: {
          label: function (context) {
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = total ? Math.round((value / total) * 100) : 0;
            return `${context.label}: ₦${value.toLocaleString()} (${percentage}%)`;
          },
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-100 h-full flex flex-col animate-fade-in">
      <h3 className="text-lg md:text-xl font-black text-slate-800 mb-6 tracking-tight">
        Fee Breakdown
      </h3>

      <div className="relative w-full h-64 md:h-72 flex items-center justify-center">
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-10 md:pb-12">
          <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">
            Total Billed
          </span>
          <span className="text-xl md:text-2xl font-extrabold text-slate-800 mt-1">
            ₦{totalBilled.toLocaleString()}
          </span>
        </div>

        <div className="w-full h-full relative z-10">
          <Doughnut data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}

export default FeeChart;
