import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Prev_Next_btn = ({ page, setpage, theme }) => {
  const Handle_Prev = () => {
    if (page > 1) {
      setpage((p) => p - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const Handle_Next = () => {
    setpage((p) => p + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isDark = theme === "dark";

  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 my-8 py-4 px-6">
      <div className="flex items-center gap-3">
        <button
          disabled={page <= 1}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm ${
            page <= 1
              ? "opacity-40 cursor-not-allowed border border-transparent"
              : isDark
              ? "bg-slate-800 text-slate-100 hover:bg-amber-500 hover:text-slate-900 border border-slate-700 active:scale-95 cursor-pointer"
              : "bg-white text-slate-800 hover:bg-amber-500 hover:text-white border border-slate-200 active:scale-95 cursor-pointer"
          }`}
          onClick={Handle_Prev}
        >
          <FiChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Page Badge */}
        <div className={`px-4 py-2 rounded-xl text-sm font-bold border ${
          isDark
            ? "bg-slate-800/80 border-slate-700 text-amber-400"
            : "bg-slate-100 border-slate-200 text-amber-600"
        }`}>
          Page {page}
        </div>

        <button
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm cursor-pointer ${
            isDark
              ? "bg-slate-800 text-slate-100 hover:bg-amber-500 hover:text-slate-900 border border-slate-700 active:scale-95"
              : "bg-white text-slate-800 hover:bg-amber-500 hover:text-white border border-slate-200 active:scale-95"
          }`}
          onClick={Handle_Next}
        >
          <span>Next</span>
          <FiChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Prev_Next_btn;
