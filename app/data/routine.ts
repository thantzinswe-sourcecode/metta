export interface JourneyDay {
  day: number; // 1-108
  level: number; // 1-12
  levelDay: number; // 1-9 within level
  reps: number; // repetitions per day
  label: string;
  schedule: string;
  tasks: string[];
  note?: string;
  color: string; // tailwind color class prefix
  colorBg: string;
  colorText: string;
  colorRing: string;
  colorBorder: string;
}

export function toBurmeseNum(n: number): string {
  const map: Record<string, string> = {
    "0": "၀", "1": "၁", "2": "၂", "3": "၃", "4": "၄",
    "5": "၅", "6": "၆", "7": "၇", "8": "၈", "9": "၉",
  };
  return String(n).split("").map((c) => map[c] ?? c).join("");
}

export const levelMeta = [
  {
    level: 1,
    name: "အဆင့် ၁ — မူလ",
    shortName: "မူလ",
    reps: 9,
    color: "amber",
    colorBg: "bg-amber-100",
    colorText: "text-amber-800",
    colorRing: "ring-amber-500",
    colorBorder: "border-amber-300",
    colorSolid: "bg-amber-500",
    colorLight: "bg-amber-50",
  },
  {
    level: 2,
    name: "အဆင့် ၂ — အောင်",
    shortName: "အောင်",
    reps: 18,
    color: "emerald",
    colorBg: "bg-emerald-100",
    colorText: "text-emerald-800",
    colorRing: "ring-emerald-500",
    colorBorder: "border-emerald-300",
    colorSolid: "bg-emerald-500",
    colorLight: "bg-emerald-50",
  },
  {
    level: 3,
    name: "အဆင့် ၃ — ငွေ",
    shortName: "ငွေ",
    reps: 27,
    color: "sky",
    colorBg: "bg-sky-100",
    colorText: "text-sky-800",
    colorRing: "ring-sky-500",
    colorBorder: "border-sky-300",
    colorSolid: "bg-sky-500",
    colorLight: "bg-sky-50",
  },
  {
    level: 4,
    name: "အဆင့် ၄ — စိတ်",
    shortName: "စိတ်",
    reps: 36,
    color: "rose",
    colorBg: "bg-rose-100",
    colorText: "text-rose-800",
    colorRing: "ring-rose-500",
    colorBorder: "border-rose-300",
    colorSolid: "bg-rose-500",
    colorLight: "bg-rose-50",
  },
  {
    level: 5,
    name: "အဆင့် ၅ — လာဘ်",
    shortName: "လာဘ်",
    reps: 45,
    color: "violet",
    colorBg: "bg-violet-100",
    colorText: "text-violet-800",
    colorRing: "ring-violet-500",
    colorBorder: "border-violet-300",
    colorSolid: "bg-violet-500",
    colorLight: "bg-violet-50",
  },
  {
    level: 6,
    name: "အဆင့် ၆ — ပညာ",
    shortName: "ပညာ",
    reps: 54,
    color: "orange",
    colorBg: "bg-orange-100",
    colorText: "text-orange-800",
    colorRing: "ring-orange-500",
    colorBorder: "border-orange-300",
    colorSolid: "bg-orange-500",
    colorLight: "bg-orange-50",
  },
  {
    level: 7,
    name: "အဆင့် ၇ — ပီယ",
    shortName: "ပီယ",
    reps: 63,
    color: "teal",
    colorBg: "bg-teal-100",
    colorText: "text-teal-800",
    colorRing: "ring-teal-500",
    colorBorder: "border-teal-300",
    colorSolid: "bg-teal-500",
    colorLight: "bg-teal-50",
  },
  {
    level: 8,
    name: "အဆင့် ၈ — ဒုက္ခငြိမ်း",
    shortName: "ဒုက္ခငြိမ်း",
    reps: 72,
    color: "cyan",
    colorBg: "bg-cyan-100",
    colorText: "text-cyan-800",
    colorRing: "ring-cyan-500",
    colorBorder: "border-cyan-300",
    colorSolid: "bg-cyan-500",
    colorLight: "bg-cyan-50",
  },
  {
    level: 9,
    name: "အဆင့် ၉ — အဟောင်းပြန်တွေ့",
    shortName: "အဟောင်းပြန်တွေ့",
    reps: 81,
    color: "fuchsia",
    colorBg: "bg-fuchsia-100",
    colorText: "text-fuchsia-800",
    colorRing: "ring-fuchsia-500",
    colorBorder: "border-fuchsia-300",
    colorSolid: "bg-fuchsia-500",
    colorLight: "bg-fuchsia-50",
  },
  {
    level: 10,
    name: "အဆင့် ၁၀ — ဓာတ်သိမ်း",
    shortName: "ဓာတ်သိမ်း",
    reps: 90,
    color: "lime",
    colorBg: "bg-lime-100",
    colorText: "text-lime-800",
    colorRing: "ring-lime-500",
    colorBorder: "border-lime-300",
    colorSolid: "bg-lime-500",
    colorLight: "bg-lime-50",
  },
  {
    level: 11,
    name: "အဆင့် ၁၁ — မှန် / တန်ပြန်",
    shortName: "မှန် / တန်ပြန်",
    reps: 99,
    color: "indigo",
    colorBg: "bg-indigo-100",
    colorText: "text-indigo-800",
    colorRing: "ring-indigo-500",
    colorBorder: "border-indigo-300",
    colorSolid: "bg-indigo-500",
    colorLight: "bg-indigo-50",
  },
  {
    level: 12,
    name: "အဆင့် ၁၂ — အလုံးစုံအောင်",
    shortName: "အလုံးစုံအောင်",
    reps: 108,
    color: "red",
    colorBg: "bg-red-100",
    colorText: "text-red-800",
    colorRing: "ring-red-500",
    colorBorder: "border-red-300",
    colorSolid: "bg-red-500",
    colorLight: "bg-red-50",
  },
];

export function getLevelMeta(level: number) {
  return levelMeta[level - 1];
}

const START_DATE = "2026-05-09";
export { START_DATE };

export function getRewards(level: number, levelDay: number): string[] {
  switch (level) {
    case 1:
      return [
        "အုတ်မြစ်ချခြင်းဖြစ်ပါတယ်။",
      ];
    case 2:
      return [
        "ကိုယ်လုပ်တဲ့ကိစ္စတွေ အောင်မြင်လာတတ်ပါတယ်။",
      ];
    case 3:
      return [
        "ငွေကြေးကိစ္စ အထူးအဆင်ပြေနိုင်ပါတယ်။",
        "ဒီအဆင့်မှာစပြီး ထူးခြားလာတတ်ပါတယ်။",
      ];
    case 4:
      return [
        "စိတ်အေးချမ်းမှု အထူးရလာတတ်ပါတယ်။",
      ];
    case 5:
      return [
        "လာဘ်လာဘ ပေါများလာတတ်ပါတယ်။",
      ];
    case 6:
      return [
        "အတတ်ပညာတွေတတ်မြောက်အောင်မြင်လာတတ်ပါတယ်။",
      ];
    case 7:
      return [
        "ချစ်ခင်လေးစားသူ များလာတတ်ပါတယ်။",
      ];
    case 8:
      return [
        "ရှိတဲ့ဒုက္ခတွေ ငြိမ်းအေးသွားနိုင်ပါတယ်။",
      ];
    case 9:
      return [
        "ပျောက်တဲ့ပစ္စည်းတွေ၊ မတွေ့တာကြာတဲ့သူတွေ၊ အဆက်ပြတ်သွားတဲ့သူတွေနဲ့ပြန်ဆုံရတတ်ပါတယ်။",
      ];
    case 10:
      return [
        "ဖြစ်ရန်ရှိသောအညံ့များပြေပျောက်ခြင်း။",
        "ဖြစ်ရန်ရှိသောကံဆိုးမှုများမဖြစ်တော့ခြင်း။",
      ];
    case 11:
      return [
        "အခြားသူတွေကိုယ့်ကိုကောင်းတာလုပ်လုပ်၊ မကောင်းတာလုပ်လုပ် တူသောအကျိုးကိုလျှင်မြန်စွာပေးနိုင်ပါတယ်။",
      ];
    case 12:
      return [
        "ဘာမဆိုအောင်မြင်နိုင်ပါတယ်။",
      ];
    default:
      return ["စိတ်ချမ်းသာမှု ခံစားပါ"];
  }
}

function getNote(level: number, levelDay: number): string | undefined {
  if (levelDay === 9) {
    return `အဆင့် ${toBurmeseNum(level)} ပြီးစီး — နေ့ ${toBurmeseNum(levelDay)}။ နောက်တစ်ဆင့်သို့ ချံ့ထွန်းပါ။`;
  }
  if (level === 1 && levelDay === 1) {
    return "ခရီးစဉ် စတင်ခြင်း — မိမိကိုယ်တိုင်အား မေတ္တာပို့ခြင်းဖြင့် စတင်ပါ။";
  }
  if (level === 12 && levelDay === 9) {
    return "မေတ္တာသုတ် ခရီးစဉ် ၁၀၈ ရက် အားလုံး ပြီးစီး — မေတ္တာစိတ်အား ထာဝရထိန်းသိမ်းပါ။";
  }
  return undefined;
}

export const routineData: JourneyDay[] = [];

for (let level = 1; level <= 12; level++) {
  const meta = levelMeta[level - 1];
  for (let day = 1; day <= 9; day++) {
    const globalDay = (level - 1) * 9 + day;
    routineData.push({
      day: globalDay,
      level,
      levelDay: day,
      reps: meta.reps,
      label: `${meta.shortName} နေ့ ${toBurmeseNum(day)}`,
      schedule: `တစ်နေ့ ${toBurmeseNum(meta.reps)} ခေါက် × ၉ ရက် — ${meta.name}`,
      tasks: getRewards(level, day),
      note: getNote(level, day),
      color: meta.color,
      colorBg: meta.colorBg,
      colorText: meta.colorText,
      colorRing: meta.colorRing,
      colorBorder: meta.colorBorder,
    });
  }
}


