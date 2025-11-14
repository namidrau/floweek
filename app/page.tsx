"use client";

import { useState } from "react";
import { Calendar, CalendarDays } from "lucide-react";
import WeekFlow from "./components/WeekFlow";
import MonthFlow from "./components/MonthFlow";

export default function Page() {
  const [view, setView] = useState<"week" | "month">("week");

  return (
    <div className="min-h-screen bg-[#F8FAFB]">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2C3E50]">FloWeek</h1>
            
            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setView("week")}
                className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  view === "week"
                    ? "bg-white text-[#7BA7BC] shadow-sm"
                    : "text-[#95A5B8] hover:text-[#5A6C7D]"
                }`}
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-base">Woche</span>
              </button>
              <button
                onClick={() => setView("month")}
                className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  view === "month"
                    ? "bg-white text-[#7BA7BC] shadow-sm"
                    : "text-[#95A5B8] hover:text-[#5A6C7D]"
                }`}
              >
                <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-base">Monat</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="pb-20 sm:pb-6">
        {view === "week" ? <WeekFlow /> : <MonthFlow />}
      </div>
    </div>
  );
}