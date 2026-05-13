"use client";

import { useState, useEffect, useMemo } from "react";
import { routineData, START_DATE, getLevelMeta, toBurmeseNum, levelMeta, getRewards } from "./data/routine";
import DayDetail from "./components/DayDetail";
import CalendarView from "./components/CalendarView";
import Drawer from "./components/Drawer";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CalendarDays,
  Layers,
  MapPin,
  BookOpen,
} from "lucide-react";

function getLocalDateString(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDaysDiff(start: string, end: string): number {
  const s = new Date(start + "T00:00:00");
  const e = new Date(end + "T00:00:00");
  return Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
}

function formatMyanmarDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  const months = [
    "ဇန်နဝါရီ", "ဖေဖော်ဝါရီ", "မတ်", "ဧပြီ", "မေ", "ဇွန်",
    "ဇူလိုင်", "ဩဂုတ်", "စက်တင်ဘာ", "အောက်တိုဘာ", "နိုဝင်ဘာ", "ဒီဇင်ဘာ",
  ];
  return `${toBurmeseNum(d.getDate())} ${months[d.getMonth()]} ${toBurmeseNum(d.getFullYear())}`;
}

function getWeekNumber(dayIndex: number): number {
  return Math.floor(dayIndex / 7) + 1;
}

export default function Home() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const todayStr = useMemo(() => getLocalDateString(new Date()), []);

  const currentDayIndex = useMemo(() => {
    const diff = getDaysDiff(START_DATE, todayStr);
    if (diff < 0 || diff >= routineData.length) return -1;
    return diff;
  }, [todayStr]);

  const todayRoutine =
    currentDayIndex >= 0 ? routineData[currentDayIndex] : null;

  const handleSelectDay = (day: number) => {
    setSelectedDay(day);
  };

  const handleCloseDetail = () => {
    setSelectedDay(null);
  };

  const handlePrevDetail = () => {
    if (selectedDay !== null && selectedDay > 0) {
      setSelectedDay(selectedDay - 1);
    }
  };

  const handleNextDetail = () => {
    if (selectedDay !== null && selectedDay < routineData.length - 1) {
      setSelectedDay(selectedDay + 1);
    }
  };

  const status = useMemo(() => {
    const diff = getDaysDiff(START_DATE, todayStr);
    if (diff < 0) return "not-started";
    if (diff >= routineData.length) return "completed";
    return "active";
  }, [todayStr]);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-amber-600 text-lg">ဖွင့်နေသည်...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* Header */}
      <header className="relative overflow-hidden bg-amber-500 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvc3ZnPg==')] opacity-30" />
        <div className="relative max-w-5xl mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={20} className="text-amber-100" />
                <span className="text-amber-100 text-sm font-medium tracking-wide uppercase">
                  ၁၂ အဆင့် ၁၀၈ ရက် ခရီးစဉ်
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                မေတ္တာသုတ်
              </h1>
              <p className="text-amber-100 mt-1 text-sm md:text-base">
                နေ့စဉ်လုပ်ဆောင်ရန် သတ်မှတ်ချက်များ
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2.5 rounded-xl font-medium text-sm transition-colors"
              >
                <BookOpen size={18} />
                လုပ်ဆောင်ရန် လမ်းညွှန်
              </button>
              <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-lg">
              <CalendarDays size={18} className="text-amber-500 shrink-0" />
              <div>
                <p className="text-xs text-stone-500">စတင်သည့်နေ့</p>
                <p className="text-stone-800 font-semibold text-sm">
                  {formatMyanmarDate(START_DATE)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </header>

      {/* Status Banner */}
      {status === "active" && todayRoutine && (
        <div className="max-w-5xl mx-auto px-4 w-full -mt-6 relative z-10">
          <div className="bg-white rounded-2xl shadow-xl border border-amber-200 p-5 md:p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl ${todayRoutine.colorBg} ${todayRoutine.colorText} flex items-center justify-center text-xl font-black shadow-lg border-2 ${todayRoutine.colorBorder}`}>
                  {toBurmeseNum(todayRoutine.day)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`${todayRoutine.colorBg} ${todayRoutine.colorText} text-xs font-bold px-2 py-0.5 rounded-full`}>
                      ယနေ့
                    </span>
                    <span className="text-xs font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Layers size={12} />
                      {getLevelMeta(todayRoutine.level).name}
                    </span>
                    <span className="text-xs font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Layers size={12} />
                      {toBurmeseNum(todayRoutine.reps)} ခေါက်/နေ့
                    </span>
                  </div>
                  <span className="text-amber-700 text-sm font-medium">
                    {todayRoutine.label}
                  </span>
                  <p className="text-stone-600 text-sm">
                    {todayRoutine.schedule}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedDay(currentDayIndex - 1)}
                  disabled={currentDayIndex <= 0}
                  aria-label="ရှေ့ရက်သို့"
                  className={`p-2.5 rounded-xl transition-colors ${
                    currentDayIndex > 0
                      ? "bg-stone-100 text-stone-700 hover:bg-stone-200"
                      : "bg-stone-50 text-stone-300 cursor-not-allowed"
                  }`}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setSelectedDay(currentDayIndex)}
                  className="px-4 py-2.5 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 transition-colors text-sm"
                >
                  အသေးစိတ် ကြည့်ရန်
                </button>
                <button
                  onClick={() => setSelectedDay(currentDayIndex + 1)}
                  disabled={currentDayIndex >= routineData.length - 1}
                  aria-label="နောက်ရက်သို့"
                  className={`p-2.5 rounded-xl transition-colors ${
                    currentDayIndex < routineData.length - 1
                      ? "bg-stone-100 text-stone-700 hover:bg-stone-200"
                      : "bg-stone-50 text-stone-300 cursor-not-allowed"
                  }`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-amber-100">
              <ul className="space-y-2">
                {todayRoutine.tasks.map((task, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-stone-700"
                  >
                    <span className={`w-5 h-5 rounded-full ${todayRoutine.colorBg} ${todayRoutine.colorText} flex items-center justify-center text-xs font-bold shrink-0 mt-0.5`}>
                      {toBurmeseNum(i + 1)}
                    </span>
                    <span className="leading-relaxed">{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {status === "completed" && (
        <div className="max-w-5xl mx-auto px-4 w-full -mt-6 relative z-10">
          <div className="bg-emerald-50 rounded-2xl shadow-lg border border-emerald-200 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <Sparkles size={24} />
            </div>
            <h3 className="text-lg font-bold text-emerald-800 mb-1">
              ခရီးစဉ် ပြီးစီးပါပြီ
            </h3>
            <p className="text-sm text-emerald-700">
              မေတ္တာသုတ် ၁၀၈ ရက် ခရီးစဉ်အား အောင်မြင်စွာ ပြီးစီးခဲ့ပါသည်။
            </p>
            <p className="text-xs text-emerald-600 mt-2">
              စတင်သည့်နေ့ — {formatMyanmarDate(START_DATE)}
            </p>
          </div>
        </div>
      )}

      {status === "not-started" && (
        <div className="max-w-5xl mx-auto px-4 w-full -mt-6 relative z-10">
          <div className="bg-white rounded-2xl shadow-lg border border-amber-200 p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
              <CalendarDays size={24} />
            </div>
            <h3 className="text-lg font-bold text-amber-900 mb-1">
              ခရီးစဉ်စတင်ရန် အသင့်ဖြစ်နေပါပြီ
            </h3>
            <p className="text-sm text-stone-600 mb-2">
              မေတ္တာသုတ် ၁၀၈ ရက် ခရီးစဉ်ကို {formatMyanmarDate(START_DATE)} တွင် စတင်ပါမည်။
            </p>
            <p className="text-xs text-stone-400">
              ယခု အစီအစဉ်အားလုံးကို ကြိုတင် ကြည့်ရှုနိုင်ပါသည်။
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto px-4 py-8 w-full space-y-8">
        {/* Calendar */}
        <CalendarView
          routineData={routineData}
          currentDayIndex={currentDayIndex}
          onSelectDay={handleSelectDay}
        />
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 py-6 text-center text-stone-400 text-sm">
        <p>မေတ္တာသုတ် ခရီးစဉ်ပြက္ခဒိန် — ၁၀၈ ရက် ခရီးစဉ်</p>
      </footer>

      {/* Day Detail Modal */}
      {selectedDay !== null && (
        <DayDetail
          routine={routineData[selectedDay]}
          onClose={handleCloseDetail}
          onPrev={handlePrevDetail}
          onNext={handleNextDetail}
          hasPrev={selectedDay > 0}
          hasNext={selectedDay < routineData.length - 1}
          isToday={selectedDay === currentDayIndex}
        />
      )}

      {/* Instructions Drawer */}
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="လုပ်ဆောင်ရန် လမ်းညွှန်"
      >
        <div className="space-y-4 text-stone-700 text-sm leading-relaxed">
          {levelMeta.map((l) => {
            const rewards = getRewards(l.level, 1);
            const isActive = todayRoutine ? todayRoutine.level === l.level : false;
            const isPast = todayRoutine ? todayRoutine.level > l.level : false;
            return (
              <div
                key={l.level}
                className={`rounded-xl border p-4 transition-colors ${
                  isActive
                    ? `${l.colorBg} ${l.colorBorder} ring-1 ${l.colorBorder.replace("border-", "ring-")}`
                    : isPast
                    ? "bg-stone-50 border-stone-100 opacity-60"
                    : "bg-white border-stone-100"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full ${l.colorSolid} text-white flex items-center justify-center text-sm font-bold shrink-0 mt-0.5`}>
                    {toBurmeseNum(l.level)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="font-bold text-stone-900 text-sm">{l.name}</h4>
                      {isActive && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${l.colorBg} ${l.colorText}`}>
                          လက်ရှိ
                        </span>
                      )}
                      {isPast && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-500">
                          ပြီးစီး
                        </span>
                      )}
                    </div>
                    <ul className="text-sm text-stone-600 leading-relaxed space-y-1">
                      {rewards.map((reward, i) => (
                        <li key={i}>• {reward}</li>
                      ))}
                    </ul>
                    <p className={`text-xs font-medium mt-1 ${l.colorText}`}>
                      တစ်နေ့ {toBurmeseNum(l.reps)} ခေါက်၊ ၉ ရက်
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Drawer>
    </div>
  );
}
