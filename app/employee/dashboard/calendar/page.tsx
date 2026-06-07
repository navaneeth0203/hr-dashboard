"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

type DayType = "present" | "absent" | "leave" | "holiday" | "today" | "weekend" | "";

interface MarkedDay {
  day: number;
  type: DayType;
}

const markedDays2026May: MarkedDay[] = [
  { day: 1, type: "present" },
  { day: 2, type: "present" },
  { day: 3, type: "holiday" }, // Sunday
  { day: 4, type: "weekend" }, // Sunday
  { day: 5, type: "present" },
  { day: 6, type: "present" },
  { day: 7, type: "present" },
  { day: 8, type: "absent" },
  { day: 9, type: "present" },
  { day: 10, type: "weekend" },
  { day: 11, type: "weekend" },
  { day: 12, type: "present" },
  { day: 13, type: "leave" },
  { day: 14, type: "present" },
  { day: 15, type: "present" },
  { day: 16, type: "present" },
  { day: 17, type: "weekend" },
  { day: 18, type: "weekend" },
  { day: 19, type: "present" },
  { day: 20, type: "leave" },
  { day: 21, type: "present" },
  { day: 22, type: "present" },
  { day: 23, type: "today" },
  { day: 24, type: "weekend" },
  { day: 25, type: "weekend" },
  { day: 26, type: "" },
  { day: 27, type: "" },
  { day: 28, type: "" },
  { day: 29, type: "" },
  { day: 30, type: "leave" },
  { day: 31, type: "weekend" },
];

const upcomingHolidays = [
  { name: "Republic Day", date: "Jan 26, 2026", passed: true },
  { name: "Holi", date: "Mar 14, 2026", passed: true },
  { name: "Eid ul-Fitr", date: "Apr 10, 2026", passed: true },
  { name: "Independence Day", date: "Aug 15, 2026", passed: false },
  { name: "Diwali", date: "Oct 20, 2026", passed: false },
  { name: "Christmas", date: "Dec 25, 2026", passed: false },
];

const dayTypeStyles: Record<DayType, string> = {
  present: "bg-green-100 text-green-700 font-semibold",
  absent: "bg-red-100 text-red-700 font-semibold",
  leave: "bg-yellow-100 text-yellow-700 font-semibold",
  holiday: "bg-blue-100 text-blue-700 font-semibold",
  today: "ring-2 ring-[#4F3CC9] bg-[#EDE9FF] text-[#4F3CC9] font-bold",
  weekend: "text-gray-300",
  "": "text-gray-700 hover:bg-gray-50",
};

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function CalendarPage() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(4); // 0-indexed May

  const goToPrev = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goToNext = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const getDayType = (day: number): DayType => {
    if (currentMonth === 4 && currentYear === 2026) {
      const found = markedDays2026May.find((d) => d.day === day);
      return found?.type ?? "";
    }
    const dow = new Date(currentYear, currentMonth, day).getDay();
    if (dow === 0 || dow === 6) return "weekend";
    return "";
  };

  const upcomingLeaves = ["May 30, 2026"];

  const nextHolidays = upcomingHolidays.filter((h) => !h.passed).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
        <p className="text-gray-500 text-sm mt-1">
          View your attendance, leaves, and upcoming events.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={goToPrev}
              className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-[#F5F3FF] transition-colors"
            >
              <ChevronLeft size={18} className="text-gray-600" />
            </button>
            <h2 className="text-lg font-bold text-gray-900">
              {MONTHS[currentMonth]} {currentYear}
            </h2>
            <button
              onClick={goToNext}
              className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-[#F5F3FF] transition-colors"
            >
              <ChevronRight size={18} className="text-gray-600" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS_OF_WEEK.map((d) => (
              <div
                key={d}
                className="text-center text-xs font-semibold text-gray-400 py-2"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for first week offset */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {/* Day cells */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dtype = getDayType(day);
              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-xl text-sm cursor-default transition-all ${dayTypeStyles[dtype]}`}
                >
                  {day}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap gap-4">
            {[
              { color: "bg-green-200", label: "Present" },
              { color: "bg-red-200", label: "Absent" },
              { color: "bg-yellow-200", label: "Leave" },
              { color: "bg-blue-200", label: "Holiday" },
              {
                color: "ring-2 ring-[#4F3CC9] bg-[#EDE9FF]",
                label: "Today",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div
                  className={`w-4 h-4 rounded-md ${item.color}`}
                />
                <span className="text-xs text-gray-500">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Upcoming Events */}
        <div className="space-y-4">
          {/* Upcoming Holidays */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
              <CalendarDays size={16} className="text-blue-500" />
              Upcoming Holidays
            </h3>
            <div className="space-y-3">
              {nextHolidays.map((holiday) => (
                <div
                  key={holiday.name}
                  className="flex items-center justify-between p-3 bg-blue-50 rounded-xl"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {holiday.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {holiday.date}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
                    Holiday
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Approved Leaves */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
              <CalendarDays size={16} className="text-yellow-500" />
              Approved Leaves
            </h3>
            <div className="space-y-3">
              {upcomingLeaves.map((date) => (
                <div
                  key={date}
                  className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{date}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Casual Leave</p>
                  </div>
                  <span className="text-xs font-medium text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded-full">
                    Approved
                  </span>
                </div>
              ))}
              {upcomingLeaves.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-4">
                  No upcoming leaves
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
