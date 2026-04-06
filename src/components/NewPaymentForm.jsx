import { useState } from "react";

function NewPaymentForm({ onProceedToPay }) {
  const [feeName, setFeeName] = useState("");
  const [academicSession, setAcademicSession] = useState("");
  const [semester, setSemester] = useState("");
  const [paymentPlan, setPaymentPlan] = useState("");

  // Academic Sessions Generator
  const academicSessions = [];
  for (let year = 2000; year <= 2050; year++) {
    academicSessions.push(`${year}/${year + 1}`);
  }

  // Fee Calculator
  const calculateAmount = () => {
    let calculatedAmount = 0;

    if (feeName) {
      if (feeName === "Tuition Fee (Undergraduate)") {
        calculatedAmount = paymentPlan.includes("Installment")
          ? 450000
          : 900000;
      } else if (feeName === "Tuition Fee (Postgraduate)") {
        calculatedAmount = paymentPlan.includes("Installment")
          ? 600000
          : 1200000;
      } else {
        const fixedFees = {
          "Acceptance Fee": 80000,
          "Hostel Accommodation": 150000,
          "ICT & Portal Access Fee": 25000,
          "Medical & Clinic Fee": 15000,
          "Library & Research Fee": 20000,
          "SUG & Departmental Dues": 10000,
          "Course Registration Penalty (Late)": 20000,
          "Change of Course / Institution": 50000,
          "Transcript Processing & Courier": 25000,
          "Convocation & Certificate Fee": 60000,
          "Maintenance Fee": 30000,
          "Carryover / Extra Credit Fee": 15000,
        };

        calculatedAmount = fixedFees[feeName] || 25000;
      }
    }

    return calculatedAmount;
  };

  const amount = calculateAmount();
  const isTuition = feeName.includes("Tuition");

  const handleSubmit = (e) => {
    e.preventDefault();

    const draftTransaction = {
      isNew: true,
      description: feeName,
      amount: Number(amount),
      year: academicSession,
      semester: semester,
      paymentType: isTuition ? paymentPlan : "Full Payment",
    };

    onProceedToPay(draftTransaction);

    // Reset
    setFeeName("");
    setAcademicSession("");
    setSemester("");
    setPaymentPlan("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8 animate-fade-in">
      {/* Premium Header */}
      <div className="bg-indigo-600 p-5 md:p-6">
        <h3 className="text-base md:text-lg font-black text-white uppercase tracking-widest">
          Initiate New Payment
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-6">
          {/* Fee Category */}
          <div className="md:col-span-2 lg:col-span-3">
            <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
              Choose Fee Category
            </label>
            <select
              required
              value={feeName}
              onChange={(e) => setFeeName(e.target.value)}
              className="w-full border-2 border-slate-200 rounded-xl p-3.5 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold text-slate-700 hover:border-slate-300 cursor-pointer"
            >
              <option value="" disabled>
                Select a fee category...
              </option>

              <optgroup label="Tuition & Enrollment">
                <option value="Acceptance Fee">Acceptance Fee</option>
                <option value="Tuition Fee (Undergraduate)">
                  Tuition Fee (Undergraduate)
                </option>
                <option value="Tuition Fee (Postgraduate)">
                  Tuition Fee (Postgraduate)
                </option>
                <option value="Carryover / Extra Credit Fee">
                  Carryover / Extra Credit Fee
                </option>
              </optgroup>

              <optgroup label="Campus & Student Life">
                <option value="Hostel Accommodation">
                  Hostel Accommodation
                </option>
                <option value="Medical & Clinic Fee">
                  Medical & Clinic Fee
                </option>
                <option value="ICT & Portal Access Fee">
                  ICT & Portal Access Fee
                </option>
                <option value="Library & Research Fee">
                  Library & Research Fee
                </option>
                <option value="SUG & Departmental Dues">
                  SUG & Departmental Dues
                </option>
                <option value="Maintenance Fee">Maintenance Fee</option>
              </optgroup>

              <optgroup label="Academic & Administrative">
                <option value="Transcript Processing & Courier">
                  Transcript Processing & Courier
                </option>
                <option value="Convocation & Certificate Fee">
                  Convocation & Certificate Fee
                </option>
                <option value="Course Registration Penalty (Late)">
                  Course Registration Penalty (Late)
                </option>
                <option value="Change of Course / Institution">
                  Change of Course / Institution
                </option>
              </optgroup>
            </select>
          </div>

          {/* Academic Session */}
          <div>
            <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
              Academic Session
            </label>
            <select
              required
              value={academicSession}
              onChange={(e) => setAcademicSession(e.target.value)}
              className="w-full border-2 border-slate-200 rounded-xl p-3.5 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold text-slate-700 hover:border-slate-300 cursor-pointer transition-all"
            >
              <option value="" disabled>
                Select Session
              </option>
              {academicSessions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Semester */}
          <div>
            <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
              Semester
            </label>
            <select
              required
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full border-2 border-slate-200 rounded-xl p-3.5 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold text-slate-700 hover:border-slate-300 cursor-pointer transition-all"
            >
              <option value="" disabled>
                Select Semester
              </option>
              <option value="First">First Semester</option>
              <option value="Second">Second Semester</option>
            </select>
          </div>

          {/* Payment Plan */}
          <div>
            <label className="block text-xs font-black text-slate-400 mb-2 uppercase tracking-widest">
              Payment Plan
            </label>
            <select
              required
              value={paymentPlan}
              onChange={(e) => setPaymentPlan(e.target.value)}
              disabled={!isTuition && feeName !== ""}
              className="w-full border-2 border-slate-200 rounded-xl p-3.5 bg-white disabled:bg-slate-50 disabled:text-slate-400 disabled:border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold text-slate-700 hover:border-slate-300 cursor-pointer transition-all"
            >
              <option value="" disabled>
                Select Plan
              </option>
              <option value="Full Payment (100%)">Full Payment (100%)</option>
              <option value="First Installment (50%)">
                First Installment (50%)
              </option>
              <option value="Second Installment (50%)">
                Second Installment (50%)
              </option>
            </select>
          </div>

          {/* Premium Amount Display */}
          <div className="md:col-span-2 lg:col-span-3 bg-indigo-50/50 p-6 rounded-2xl border-2 border-dashed border-indigo-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-indigo-900 font-black text-lg tracking-tight">
                  Payment Summary
                </h4>
                <p className="text-indigo-600/80 text-sm font-medium mt-1">
                  The total official cost for your selected fee category.
                </p>
              </div>

              <div className="flex items-baseline gap-1 self-start sm:self-auto">
                <span className="text-xl font-bold text-indigo-500">₦</span>
                <span className="text-4xl font-black text-indigo-700">
                  {amount ? amount.toLocaleString() : "0"}
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 lg:col-span-3 pt-2">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-xl shadow-xl shadow-indigo-200 hover:-translate-y-1 active:scale-95 transition-all duration-200 uppercase tracking-widest"
            >
              Continue to Payment
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default NewPaymentForm;
