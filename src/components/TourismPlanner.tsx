import { Check, Compass, Calendar, Trash2, ArrowUpLeft } from "lucide-react";
import {
  CURATED_ROUTES,
  WONDERS_DATA,
  CuratedRoute,
} from "../data/wondersData";

interface TourismPlannerProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onApplyRoute: (ids: string[]) => void;
  onClearSaved: () => void;
  onOpenWonder: (id: string) => void;
}

const CULTURAL_TOURISM_PRINCIPLES = [
  {
    num: "٠١",
    title: "التوقيت والضوء الطبيعي",
    body: "معظم الصروح الحجرية العظمى — من أهرامات الجيزة إلى البتراء وتاج محل — تكشف عن أعمق تفاصيلها الهندسية في الساعة الأولى بعد الشروق وقبيل الغروب، حيث ينخفض الزحام وتبرز النقوش تحت الضوء المائل.",
  },
  {
    num: "٠٢",
    title: "الحجز المسبق وحماية التراث",
    body: "مواقع مثل ماتشو بيتشو والكولوسيوم تعتمد سقفاً يومياً صارماً للزوار لحماية الأحجار من التآكل. احجز التصاريح الرسمية قبل 6 إلى 12 أسبوعاً لضمان الدخول الهادئ.",
  },
  {
    num: "٠٣",
    title: "القراءة التاريخية قبل السفر",
    body: "زيارة المعلم بعد معرفة حكاية بُناته وأسراره المعمارية تحوّل المشاهدة العابرة إلى حوار حي مع التاريخ. خصص وقتاً لزيارة المتحف الوطني المجاور لكل أثر.",
  },
];

export function TourismPlanner({
  savedIds,
  onToggleSave,
  onApplyRoute,
  onClearSaved,
  onOpenWonder,
}: TourismPlannerProps) {
  const selectedWonders = WONDERS_DATA.filter((w) => savedIds.includes(w.id));
  const totalDays = selectedWonders.reduce(
    (sum, item) => sum + item.suggestedDays,
    0
  );

  const handleApplyRoute = (route: CuratedRoute) => {
    onApplyRoute(route.wonderIds);
  };

  return (
    <section
      id="tourism"
      dir="rtl"
      className="py-24 sm:py-32 border-t border-[var(--hairline)]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-24">
        {/* Part 1: Cultural Tourism Principles & Curated Routes */}
        <div className="space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs text-[#e6b97a] tracking-wide">
              القسم الرابع · السياحة الثقافية ومسارات السفر
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#f6ecf2] text-balance leading-tight">
              كيف تسافر بين عجائب العالم بوعيٍ وتأمّل
            </h2>
            <p className="text-base text-[#b9a9b5] leading-[1.9]">
              السياحة التاريخية ليست مجرد التقاط صور؛ إنها رحلة لاكتشاف كيف عاش
              الأقدمون، وما الذي تركوه لنا من جمال ومعرفة. إليك قواعد السفر
              الثقافي ومسارات مقترحة تجمع أكثر من عجيبة في رحلة واحدة.
            </p>
          </div>

          {/* 3 Clean Editorial Columns (no nested card clutter) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-[var(--hairline)]">
            {CULTURAL_TOURISM_PRINCIPLES.map((item) => (
              <div key={item.num} className="space-y-3 pt-4">
                <span className="font-editorial text-2xl text-[#e6b97a] tabular-nums">
                  {item.num}
                </span>
                <h3 className="font-editorial text-2xl text-[#f6ecf2]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.9] text-[#c4b4c0]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Curated Routes */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 text-[#f6ecf2]">
              <Compass className="w-4 h-4 text-[#e6b97a]" />
              <h3 className="font-editorial text-2xl sm:text-3xl">
                مسارات ثقافية مقترحة
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CURATED_ROUTES.map((route) => (
                <article
                  key={route.id}
                  className="flex flex-col justify-between bg-[#151220] border border-[var(--hairline)] rounded-lg p-6 sm:p-7 space-y-6"
                >
                  <div className="space-y-4">
                    <div className="text-xs text-[#b9a9b5] tabular-nums">
                      <span>{route.duration}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#e6b97a]">{route.idealSeason}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-editorial text-2xl text-[#f6ecf2]">
                        {route.title}
                      </h4>
                      <p className="text-xs text-[#c98a7c]">{route.subtitle}</p>
                    </div>

                    <p className="text-sm leading-[1.85] text-[#c4b4c0]">
                      {route.description}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-[var(--hairline)] text-xs leading-relaxed text-[#d4c5d0]">
                      {route.highlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#e6b97a] mt-0.5">—</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleApplyRoute(route)}
                    className="w-full py-2.5 px-4 text-xs font-medium bg-[#1e192d] hover:bg-[#e6b97a] text-[#f6ecf2] hover:text-[#0d0b14] border border-[var(--hairline-strong)] hover:border-transparent rounded-md transition-colors cursor-pointer"
                  >
                    اعتماد هذا المسار في مخطط رحلتي
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Interactive Personal Journey Planner */}
        <div
          id="planner"
          className="pt-16 border-t border-[var(--hairline)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left/Start: Selectable checklist of all 8 Wonders */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs text-[#e6b97a]">مخطط الرحلة التفاعلي</p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#f6ecf2]">
                صمّم قائمة عجائبك القادمة
              </h3>
              <p className="text-sm text-[#b9a9b5] leading-relaxed">
                اختر المعالم التي تحلم بزيارتها لحساب المدة المثالية لرحلتك وحفظ
                قائمتك الشخصية تلقائياً في متصفحك.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WONDERS_DATA.map((wonder) => {
                const checked = savedIds.includes(wonder.id);
                return (
                  <button
                    key={wonder.id}
                    type="button"
                    onClick={() => onToggleSave(wonder.id)}
                    aria-pressed={checked}
                    className={`text-right p-4 rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      checked
                        ? "bg-[#1c172b] border-[#e6b97a]/60 text-[#f6ecf2]"
                        : "bg-[#13101d] border-[var(--hairline)] text-[#c4b4c0] hover:border-[var(--hairline-strong)]"
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="font-editorial text-lg leading-snug text-[#f6ecf2] truncate">
                        {wonder.title}
                      </div>
                      <div className="text-xs text-[#9c8c99] tabular-nums">
                        {wonder.country} · {wonder.suggestedDays} أيام
                      </div>
                    </div>
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                        checked
                          ? "bg-[#e6b97a] border-[#e6b97a] text-[#0d0b14]"
                          : "border-[var(--hairline-strong)]"
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right/End: Live Personal Itinerary Summary */}
          <aside className="lg:col-span-5 bg-[#151220] border border-[var(--hairline)] rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--hairline)]">
              <div className="flex items-center gap-2 text-[#f6ecf2]">
                <Calendar className="w-4 h-4 text-[#e6b97a]" />
                <h4 className="font-editorial text-2xl">ملخص رحلتك المختارة</h4>
              </div>
              {selectedWonders.length > 0 && (
                <button
                  type="button"
                  onClick={onClearSaved}
                  className="inline-flex items-center gap-1.5 text-xs text-[#b9a9b5] hover:text-[#f6ecf2] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>مسح</span>
                </button>
              )}
            </div>

            {selectedWonders.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="font-editorial text-xl text-[#d4c5d0]">
                  قائمتك فارغة حالياً
                </p>
                <p className="text-xs text-[#9c8c99] leading-relaxed">
                  اختر عجيبة أو أكثر من القائمة المجاورة، أو اعتمد أحد المسارات
                  الثقافية المقترحة أعلاه.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 pb-5 border-b border-[var(--hairline)] tabular-nums">
                  <div>
                    <div className="text-xs text-[#9c8c99]">عدد المعالم</div>
                    <div className="font-editorial text-3xl text-[#f6ecf2] mt-1">
                      {selectedWonders.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#9c8c99]">
                      الأيام المقترحة للزيارة
                    </div>
                    <div className="font-editorial text-3xl text-[#e6b97a] mt-1">
                      {totalDays} يوماً
                    </div>
                  </div>
                </div>

                <ul className="divide-y divide-[var(--hairline)]">
                  {selectedWonders.map((item) => (
                    <li
                      key={item.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#f6ecf2] truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#9c8c99] truncate">
                          {item.country} · أفضل موسم: {item.bestSeason}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenWonder(item.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#e6b97a] hover:text-[#ffe9a6] shrink-0 whitespace-nowrap cursor-pointer"
                      >
                        <span>الدليل</span>
                        <ArrowUpLeft className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
