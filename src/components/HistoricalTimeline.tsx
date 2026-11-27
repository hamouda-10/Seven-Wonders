import { useState } from "react";
import { ArrowUpLeft } from "lucide-react";
import { TIMELINE_EVENTS, TimelineMilestone } from "../data/wondersData";

type EraFilter =
  | "الكل"
  | TimelineMilestone["eraGroup"];

const ERA_FILTERS: EraFilter[] = [
  "الكل",
  "العصور القديمة",
  "العصور الكلاسيكية",
  "العصور الوسطى",
  "العصر الحديث",
];

interface HistoricalTimelineProps {
  onOpenWonder: (wonderId: string) => void;
}

export function HistoricalTimeline({ onOpenWonder }: HistoricalTimelineProps) {
  const [activeEra, setActiveEra] = useState<EraFilter>("الكل");

  const filtered =
    activeEra === "الكل"
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.eraGroup === activeEra);

  return (
    <section
      id="timeline"
      dir="rtl"
      className="py-24 sm:py-32 border-t border-[var(--hairline)] bg-[#100d18]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header + Interactive Era Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs text-[#e6b97a] tracking-wide">
              القسم الثالث · تسلسل الحضارات
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#f6ecf2] text-balance leading-tight">
              أربعة آلاف وخمسمائة عام من العمارة الخالدة
            </h2>
            <p className="text-base text-[#b9a9b5] leading-[1.9]">
              تتبع كيف انتقلت عبقرية البناء من أهرامات وادي النيل إلى واجهات
              الأنباط وأقواس روما ومدرجات الإنكا والمايا وصولاً إلى قمم البرازيل.
            </p>
          </div>

          <div
            role="group"
            aria-label="تصفية الخط الزمني حسب الحقبة"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#171323] border border-[var(--hairline)] rounded-lg self-start lg:self-end"
          >
            {ERA_FILTERS.map((era) => {
              const active = activeEra === era;
              return (
                <button
                  key={era}
                  type="button"
                  onClick={() => setActiveEra(era)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#e6b97a] text-[#0d0b14]"
                      : "text-[#c4b4c0] hover:text-[#f6ecf2]"
                  }`}
                >
                  {era}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial Chronological Rows */}
        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {filtered.map((event) => (
            <div
              key={event.id}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-[#151220]/70 transition-colors px-3 sm:px-5"
            >
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="font-editorial text-2xl text-[#e6b97a] tabular-nums">
                  {event.yearLabel}
                </span>
              </div>

              <div className="md:col-span-6 space-y-1.5">
                <div className="text-xs text-[#9c8c99]">
                  {event.eraGroup} · {event.location}
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl text-[#f6ecf2]">
                  {event.title}
                </h3>
                <p className="text-sm text-[#c4b4c0] leading-relaxed">
                  {event.summary}
                </p>
              </div>

              <div className="md:col-span-3 md:text-left">
                {event.linkedWonderId ? (
                  <button
                    type="button"
                    onClick={() => onOpenWonder(event.linkedWonderId!)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e6b97a] hover:text-[#ffe9a6] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>اقرأ القصة الكاملة</span>
                    <ArrowUpLeft className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <a
                    href="#ancient"
                    className="inline-flex items-center gap-1.5 text-xs text-[#b9a9b5] hover:text-[#f6ecf2] transition-colors whitespace-nowrap"
                  >
                    <span>استعرض السجل القديم</span>
                    <ArrowUpLeft className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
