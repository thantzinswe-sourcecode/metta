"use client";

import { useState, useEffect, useMemo } from "react";
import { routineData, START_DATE, getLevelMeta, toBurmeseNum } from "./data/routine";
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
                      <MapPin size={12} />
                      အပတ်ရာ {toBurmeseNum(getWeekNumber(currentDayIndex))}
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
          {[
            { level: 1, title: "စတင်ရန် အဆင့်", name: "အဆင့် ၁ — မူလ", desc: "အေးအေးဆေးဆေးထိုင်လိုက်ပြီး မိမိကိုယ်တိုင်အား ချမ်းသာစွာရှိစေပါဟု မေတ္တာပို့ပါ။", reps: 9, colorSolid: "bg-amber-500", colorBg: "bg-amber-50", colorBorder: "border-amber-200", colorText: "text-amber-800", badgeBg: "bg-amber-100" },
            { level: 2, title: "အောင်မြင်ရန် အဆင့်", name: "အဆင့် ၂ — အောင်", desc: "ချစ်ခင်ရသော ပုဂ္ဂိုလ်တစ်ဦးကို ရွေးပြီး ချမ်းသာစွာရှိစေပါဟု မေတ္တာပို့ပါ။", reps: 18, colorSolid: "bg-emerald-500", colorBg: "bg-emerald-50", colorBorder: "border-emerald-200", colorText: "text-emerald-800", badgeBg: "bg-emerald-100" },
            { level: 3, title: "ဝင်ကြေးရန် အဆင့်", name: "အဆင့် ၃ — ဝ", desc: "သူစိမ်း တစ်ဦးကို ရွေးပြီး ချမ်းသာစွာရှိစေပါဟု မေတ္တာပို့ပါ။", reps: 27, colorSolid: "bg-sky-500", colorBg: "bg-sky-50", colorBorder: "border-sky-200", colorText: "text-sky-800", badgeBg: "bg-sky-100" },
            { level: 4, title: "စိတ်ဓာတ်မြှင့်ရန် အဆင့်", name: "အဆင့် ၄ — စိတ်", desc: "အခက်အခဲရှိသော ပုဂ္ဂိုလ်တစ်ဦးကို ရွေးပြီး ချမ်းသာစွာရှိစေပါဟု မေတ္တာပို့ပါ။", reps: 36, colorSolid: "bg-rose-500", colorBg: "bg-rose-50", colorBorder: "border-rose-200", colorText: "text-rose-800", badgeBg: "bg-rose-100" },
            { level: 5, title: "ယာဉ်လာဘ ရရှိရန် အဆင့်", name: "အဆင့် ၅ — ယာ", desc: "အရပ်လေးဘက်ရှိ သတ္တဝါအားလုံးသို့ မေတ္တာပို့ပါ။", reps: 45, colorSolid: "bg-violet-500", colorBg: "bg-violet-50", colorBorder: "border-violet-200", colorText: "text-violet-800", badgeBg: "bg-violet-100" },
            { level: 6, title: "ပညာတတ်မြောက်ရန် အဆင့်", name: "အဆင့် ၆ — ပညာ", desc: "ကမ္ဘာအနှံ့ရှိ သတ္တဝါအားလုံးသို့ ဉာဏ်ပညာပြည့်စုံစေပါဟု မေတ္တာပို့ပါ။", reps: 54, colorSolid: "bg-orange-500", colorBg: "bg-orange-50", colorBorder: "border-orange-200", colorText: "text-orange-800", badgeBg: "bg-orange-100" },
            { level: 7, title: "ပျင်းလေ့ပယ်ရှားရန် အဆင့်", name: "အဆင့် ၇ — ပျာ", desc: "မိမိကိုယ်တိုင် နှင့် အခြားသူအားလုံး ငြိမ်သက်ချမ်းသာစေပါဟု မေတ္တာပို့ပါ။", reps: 63, colorSolid: "bg-teal-500", colorBg: "bg-teal-50", colorBorder: "border-teal-200", colorText: "text-teal-800", badgeBg: "bg-teal-100" },
            { level: 8, title: "သူကြီးအား မေတ္တာပို့ရန်", name: "အဆင့် ၈ — သူကြီး", desc: "လမ်းညွှန်ပေးဖူးသော ဆရာသမားအားလုံးသို့ မေတ္တာပို့ပါ။", reps: 72, colorSolid: "bg-cyan-500", colorBg: "bg-cyan-50", colorBorder: "border-cyan-200", colorText: "text-cyan-800", badgeBg: "bg-cyan-100" },
            { level: 9, title: "မောက်မာမှု ပယ်ရှားရန်", name: "အဆင့် ၉ — အထောင်ပြန်ထွက်", desc: "မိမိနှင့် အခြားသူအားလုံး ချမ်းသာစွာရှိစေပါဟု နှလုံးသားမှ ပို့ပါ။", reps: 81, colorSolid: "bg-fuchsia-500", colorBg: "bg-fuchsia-50", colorBorder: "border-fuchsia-200", colorText: "text-fuchsia-800", badgeBg: "bg-fuchsia-100" },
            { level: 10, title: "စိတ်သိမ်းရန် အဆင့်", name: "အဆင့် ၁၀ — စိတ်သိမ်း", desc: "အရပ်လေးဘက်သို့ သတ္တဝါအားလုံးသို့ စိတ်အတွင်းမှ မေတ္တာပို့ပါ။", reps: 90, colorSolid: "bg-lime-500", colorBg: "bg-lime-50", colorBorder: "border-lime-200", colorText: "text-lime-800", badgeBg: "bg-lime-100" },
            { level: 11, title: "မုန် / တန်ပြန်ရန် အဆင့်", name: "အဆင့် ၁၁ — မုန် / တန်ပြန်", desc: "ကုသိုလ်ကို ဆင်ခြင်ပြီး သတ္တဝါအားလုံးသို့ မေတ္တာပို့ပါ။", reps: 99, colorSolid: "bg-indigo-500", colorBg: "bg-indigo-50", colorBorder: "border-indigo-200", colorText: "text-indigo-800", badgeBg: "bg-indigo-100" },
            { level: 12, title: "အလွန်စိတ်အောင် အဆင့်", name: "အဆင့် ၁၂ — အလွန်စိတ်အောင်", desc: "ကမ္ဘာတစ်ဝှန်းလုံး သတ္တဝါအားလုံး ချမ်းသာငြိမ်သက်စေပါဟု ပို့ပါ။", reps: 108, colorSolid: "bg-red-500", colorBg: "bg-red-50", colorBorder: "border-red-200", colorText: "text-red-800", badgeBg: "bg-red-100" },
          ].map((l) => {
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
                      <h4 className="font-bold text-stone-900 text-sm">{l.title} ({l.name})</h4>
                      {isActive && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${l.badgeBg} ${l.colorText}`}>
                          လက်ရှိ
                        </span>
                      )}
                      {isPast && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-500">
                          ပြီးစီး
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">{l.desc}</p>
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
