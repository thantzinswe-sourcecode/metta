"use client";

import { useMemo, useState } from "react";
import { JourneyDay, START_DATE, getLevelMeta, toBurmeseNum } from "../data/routine";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarViewProps {
  routineData: JourneyDay[];
  currentDayIndex: number;
  onSelectDay: (index: number) => void;
}

const mmMonths = [
  "ဇန်နဝါရီ",
  "ဖေဖော်ဝါရီ",
  "မတ်",
  "ဧပြီ",
  "မေ",
  "ဇွန်",
  "ဇူလိုင်",
  "ဩဂုတ်",
  "စက်တင်ဘာ",
  "အောက်တိုဘာ",
  "နိုဝင်ဘာ",
  "ဒီဇင်ဘာ",
];

const mmDays = ["တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ", "တနင်္ဂနေ့"];

function getJourneyDayIndex(dateStr: string, totalDays: number): number {
  const start = new Date(START_DATE + "T00:00:00");
  const current = new Date(dateStr + "T00:00:00");
  const diff = Math.floor((current.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  if (diff >= 0 && diff < totalDays) return diff;
  return -1;
}

function getDateStringFromIndex(index: number): string {
  const start = new Date(START_DATE + "T00:00:00");
  const d = new Date(start.getTime() + index * 24 * 60 * 60 * 1000);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLocalDateString(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function CalendarView({ routineData, currentDayIndex, onSelectDay }: CalendarViewProps) {
  const todayStr = getLocalDateString(new Date());

  // Default to current month, or start month if before start
  const defaultDate = useMemo(() => {
    const today = new Date(todayStr + "T00:00:00");
    const start = new Date(START_DATE + "T00:00:00");
    if (today < start) return new Date(start);
    return today;
  }, [todayStr]);

  const [viewDate, setViewDate] = useState(defaultDate);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth(); // 0-indexed

  const goToPrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startWeekday = firstDayOfMonth.getDay(); // 0=Sun, 1=Mon, ...
  const mondayStart = startWeekday === 0 ? 6 : startWeekday - 1;

  const cells: {
    date: number;
    dateStr: string;
    journeyIndex: number;
    isToday: boolean;
    isJourney: boolean;
    isCompleted: boolean;
    isFuture: boolean;
  }[] = useMemo(() => {
    const result = [];
    // Empty cells before the 1st
    for (let i = 0; i < mondayStart; i++) {
      result.push({
        date: 0,
        dateStr: "",
        journeyIndex: -1,
        isToday: false,
        isJourney: false,
        isCompleted: false,
        isFuture: false,
      });
    }
    // Date cells
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const jIndex = getJourneyDayIndex(dateStr, routineData.length);
      const isJourney = jIndex >= 0;
      const isToday = dateStr === todayStr;
      const isCompleted = isJourney && jIndex < currentDayIndex;
      const isFuture = isJourney && jIndex > currentDayIndex;
      result.push({
        date: d,
        dateStr,
        journeyIndex: jIndex,
        isToday,
        isJourney,
        isCompleted,
        isFuture,
      });
    }
    return result;
  }, [year, month, daysInMonth, mondayStart, todayStr, currentDayIndex]);

  const mmMonthName = `${mmMonths[month]} ${toBurmeseNum(year)}`;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-amber-200 p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={goToPrevMonth}
            className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 transition-colors"
            aria-label="ယခင်လ"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-lg font-bold text-amber-900 min-w-[140px] text-center">{mmMonthName}</h3>
          <button
            onClick={goToNextMonth}
            className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 transition-colors"
            aria-label="နောက်လ"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {Array.from({ length: 12 }, (_, i) => {
            const meta = getLevelMeta(i + 1);
            return (
              <div key={meta.level} className="flex items-center gap-1">
                <span className={`w-3 h-3 rounded ${meta.colorBg} border ${meta.colorBorder}`} />
                <span className="text-stone-600">{toBurmeseNum(meta.level)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Level Status */}
      {currentDayIndex >= 0 && currentDayIndex < routineData.length && (
        <div className="mb-4 p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {(() => {
              const currentRoutine = routineData[currentDayIndex];
              const meta = getLevelMeta(currentRoutine.level);
              return (
                <>
                  <div className={`w-10 h-10 rounded-full ${meta.colorSolid} text-white flex items-center justify-center text-sm font-bold`}>
                    {toBurmeseNum(currentRoutine.level)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-800">
                      {meta.name}
                    </p>
                    <p className="text-xs text-stone-500">
                      နေ့ {toBurmeseNum(currentRoutine.levelDay)} / ၉ — {toBurmeseNum(meta.reps)} ခေါက်/နေ့
                    </p>
                  </div>
                </>
              );
            })()}
          </div>
          <div className="text-right">
            <p className="text-xs text-stone-400">ခရီးစဉ်နေ့</p>
            <p className="text-sm font-bold text-stone-700">
              {toBurmeseNum(currentDayIndex + 1)} / {toBurmeseNum(routineData.length)}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-7 gap-1">
        {mmDays.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-bold text-stone-400 py-2"
          >
            {day}
          </div>
        ))}
        {cells.map((cell, i) => {
          if (cell.date === 0) {
            return <div key={i} className="aspect-square" />;
          }

          const routine = cell.journeyIndex >= 0 ? routineData[cell.journeyIndex] : null;
          const bgClass = routine
            ? routine.colorBg
            : cell.isToday
            ? "bg-amber-50"
            : "bg-stone-50";
          const borderClass = routine
            ? routine.colorBorder.replace("border-", "border-")
            : "border-transparent";
          const textClass = routine
            ? routine.colorText
            : "text-stone-400";
          const ringClass = cell.isToday
            ? "ring-2 ring-amber-500 ring-offset-2"
            : "";
          const opacityClass = cell.isFuture ? "opacity-60" : "";

          return (
            <button
              key={i}
              onClick={() => {
                if (cell.journeyIndex >= 0) {
                  onSelectDay(cell.journeyIndex);
                }
              }}
              disabled={cell.journeyIndex < 0}
              className={`
                aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium
                transition-all duration-200 border
                ${cell.journeyIndex >= 0 ? "hover:scale-105 cursor-pointer" : "cursor-default"}
                ${bgClass} ${borderClass} ${ringClass} ${opacityClass}
              `}
            >
              <span className={textClass}>{toBurmeseNum(cell.date)}</span>
              {routine && (
                <div className="mt-3 flex flex-col gap-1">
                  <span className={`text-[10px] ${textClass}`}>
                    အဆင့်{toBurmeseNum(routine.level)}
                  </span>
                  <span className={`text-[10px] ${textClass}`}>
                    {toBurmeseNum(routine.levelDay)} ရက်မြောက်နေ့
                  </span>
                </div>
              )}
              {cell.isCompleted && (
                <span className="text-lg mt-1">🪷</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
