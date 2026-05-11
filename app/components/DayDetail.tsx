"use client";

import { JourneyDay, getLevelMeta, toBurmeseNum } from "../data/routine";
import { X, ChevronLeft, ChevronRight, CalendarDays, Layers, Repeat } from "lucide-react";

interface DayDetailProps {
  routine: JourneyDay;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  isToday: boolean;
}

export default function DayDetail({
  routine,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  isToday,
}: DayDetailProps) {
  const meta = getLevelMeta(routine.level);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
        <div className={`sticky top-0 bg-white/95 backdrop-blur rounded-t-3xl border-b px-6 py-4 flex items-center justify-between z-10 ${meta.colorBorder}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${meta.colorSolid} text-white flex items-center justify-center text-sm font-bold`}>
              {toBurmeseNum(routine.day)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-900">
                {routine.label}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                {isToday && (
                  <span className={`text-xs font-medium ${meta.colorText} ${meta.colorBg} px-2 py-0.5 rounded-full`}>
                    ယနေ့
                  </span>
                )}
                <span className="text-xs font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Layers size={12} />
                  {meta.name}
                </span>
                <span className="text-xs font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Repeat size={12} />
                  တစ်နေ့ {routine.reps} ခေါက်
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-100 text-stone-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Schedule Info */}
          <div className={`${meta.colorLight} rounded-xl p-4 border ${meta.colorBorder}`}>
            <div className={`flex items-center gap-2 ${meta.colorText} mb-3`}>
              <CalendarDays size={16} />
              <span className="text-sm font-semibold">အစီအစဉ်</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/70 rounded-lg p-3 text-center border border-stone-100">
                <p className="text-xs text-stone-500 mb-1">အဆင့်</p>
                <p className={`text-lg font-bold ${meta.colorText}`}>{toBurmeseNum(routine.level)}</p>
                <p className="text-xs text-stone-500 mt-0.5">{meta.name}</p>
              </div>
              <div className="bg-white/70 rounded-lg p-3 text-center border border-stone-100">
                <p className="text-xs text-stone-500 mb-1">အဆင့် အတွင်း နေ့</p>
                <p className={`text-lg font-bold ${meta.colorText}`}>{toBurmeseNum(routine.levelDay)} <span className="text-sm font-normal text-stone-400">/ ၉</span></p>
              </div>
              <div className="bg-white/70 rounded-lg p-3 text-center border border-stone-100">
                <p className="text-xs text-stone-500 mb-1">တစ်နေ့ခေါက်ရေ</p>
                <p className={`text-lg font-bold ${meta.colorText}`}>{toBurmeseNum(routine.reps)}</p>
                <p className="text-xs text-stone-500 mt-0.5">ခေါက်</p>
              </div>
            </div>
            <div className="mt-3 bg-white/70 rounded-lg p-3 text-center border border-stone-100">
              <p className="text-xs text-stone-500 mb-1">ခရီးစဉ်အတွင်း နေ့ရက်စဉ်</p>
              <p className={`text-lg font-bold ${meta.colorText}`}>{toBurmeseNum(routine.day)} <span className="text-sm font-normal text-stone-400">/ ၁၀၈</span></p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-stone-500 uppercase tracking-wider mb-3">
              အကျိုးရလဒ်များ
            </h3>
            <ul className="space-y-3">
              {routine.tasks.map((task, i) => (
                <li
                  key={i}
                  className="flex gap-3 items-start bg-stone-50 rounded-xl p-4 border border-stone-100"
                >
                  <span className={`w-6 h-6 rounded-full ${meta.colorBg} ${meta.colorText} flex items-center justify-center text-xs font-bold shrink-0 mt-0.5`}>
                    {toBurmeseNum(i + 1)}
                  </span>
                  <span className="text-stone-700 leading-relaxed">{task}</span>
                </li>
              ))}
            </ul>
          </div>

          {routine.note && (
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm text-blue-800 font-medium">
                📌 {routine.note}
              </p>
            </div>
          )}
        </div>

        <div className={`sticky bottom-0 bg-white/95 backdrop-blur rounded-b-3xl border-t px-6 py-4 flex items-center justify-between ${meta.colorBorder}`}>
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="ရှေ့ရက်သို့"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              hasPrev
                ? `${meta.colorBg} ${meta.colorText} hover:opacity-80`
                : "bg-stone-100 text-stone-400 cursor-not-allowed"
            }`}
          >
            <ChevronLeft size={16} />
            ရှေ့ရက်
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext}
            aria-label="နောက်ရက်သို့"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              hasNext
                ? `${meta.colorBg} ${meta.colorText} hover:opacity-80`
                : "bg-stone-100 text-stone-400 cursor-not-allowed"
            }`}
          >
            နောက်ရက်
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
