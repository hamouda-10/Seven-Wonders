import { ArrowUpLeft } from "lucide-react";
import { ANCIENT_WONDERS, AncientWonderItem } from "../data/wondersData";
import { EditorialImage } from "./EditorialImage";

interface AncientWondersArchiveProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  onOpenGizaModal: () => void;
}

export function AncientWondersArchive({
  selectedId,
  onSelectId,
  onOpenGizaModal,
}: AncientWondersArchiveProps) {
  const selected: AncientWonderItem =
    ANCIENT_WONDERS.find((item) => item.id === selectedId) ??
    ANCIENT_WONDERS[0];

  return (
    <section
      id="ancient"
      dir="rtl"
      className="py-24 sm:py-32 border-t border-[var(--hairline)] bg-[#100d18]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="text-xs text-[#e6b97a] tracking-wide">
            القسم الأول · القائمة الإغريقية الكلاسيكية حول البحر الأبيض المتوسط
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#f6ecf2] text-balance leading-tight">
            عجائب الدنيا السبع القديمة
          </h2>
          <p className="text-base text-[#b9a9b5] leading-[1.9]">
            قائمة إغريقية قديمة لأعظم سبعة معالم حول حوض البحر الأبيض المتوسط
            والشرق القديم؛ والهرم الأكبر بالجيزة هو العجيبة الوحيدة الباقية منها
            حتى اليوم، بينما توثّق اللوحات المتحفية أدناه تصورات تاريخية دقيقة
            للست المفقودة.
          </p>
        </div>

        {/* Asymmetric Museum Ledger: 5-col interactive index + 7-col illustrated archival monograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Chronological Index List of all 7 Ancient Wonders */}
          <div
            role="tablist"
            aria-label="قائمة عجائب الدنيا السبع القديمة"
            className="lg:col-span-5 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]"
          >
            {ANCIENT_WONDERS.map((item) => {
              const isActive = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectId(item.id)}
                  className={`w-full text-right py-4 px-4 transition-colors flex items-start justify-between gap-4 cursor-pointer ${
                    isActive
                      ? "bg-[#1a1527] text-[#f6ecf2]"
                      : "text-[#c4b4c0] hover:bg-[#14101e] hover:text-[#f6ecf2]"
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`font-editorial text-lg tabular-nums shrink-0 mt-0.5 ${
                        isActive ? "text-[#e6b97a]" : "text-[#8a7a88]"
                      }`}
                    >
                      {item.order}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <div className="font-editorial text-xl leading-snug text-[#f6ecf2]">
                        {item.title}{" "}
                        <span className="text-sm font-body text-[#c98a7c]">
                          ({item.country})
                        </span>
                      </div>
                      <p className="text-xs text-[#9c8c99] leading-relaxed">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] shrink-0 whitespace-nowrap mt-1 ${
                      item.status === "باقية حتى اليوم"
                        ? "text-[#e6b97a]"
                        : "text-[#8a7a88]"
                    }`}
                  >
                    {item.status === "باقية حتى اليوم" ? "باقية" : "مفقودة"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Illustrated Archival Monograph Panel */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#151220] border border-[var(--hairline)] rounded-lg overflow-hidden"
          >
            {/* Full-bleed Museum Artwork / Photo */}
            <figure className="bg-[#0d0b14]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <EditorialImage
                  src={selected.image}
                  alt={selected.title}
                  title={selected.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-6 sm:px-8 py-3 text-xs text-[#b9a9b5] border-b border-[var(--hairline)] font-editorial">
                {selected.imageCaption}
              </figcaption>
            </figure>

            {/* Monograph Text & Metadata */}
            <div className="p-6 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--hairline)]">
                <div className="flex items-center gap-3 text-xs text-[#b9a9b5]">
                  <span className="text-[#e6b97a] tabular-nums">
                    الأعجوبة القديمة {selected.order}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selected.status}</span>
                </div>
                <span className="text-xs text-[#b9a9b5] tabular-nums">
                  {selected.era}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#f6ecf2]">
                  {selected.title}
                </h3>
                <p className="text-sm text-[#c98a7c]">{selected.location}</p>
              </div>

              <p className="text-base leading-[1.95] text-[#ded2da]">
                {selected.story}
              </p>

              <dl className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)] pt-2 text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-[#9e8e9c]">البناة والمنشئون</dt>
                  <dd className="sm:col-span-2 text-[#f6ecf2] leading-relaxed">
                    {selected.builders}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-[#9e8e9c]">المقياس المعماري</dt>
                  <dd className="sm:col-span-2 text-[#f6ecf2] tabular-nums">
                    {selected.heightOrScale}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-[#9e8e9c]">السمة الهندسية</dt>
                  <dd className="sm:col-span-2 text-[#d4c5d0] leading-relaxed">
                    {selected.architecturalNote}
                  </dd>
                </div>
                <div className="py-3 pb-0 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-[#9e8e9c]">مصيرها التاريخي</dt>
                  <dd className="sm:col-span-2 text-[#e6b97a]/95 leading-relaxed">
                    {selected.fate}
                  </dd>
                </div>
              </dl>

              {selected.id === "ancient-giza" && (
                <div className="pt-4 border-t border-[var(--hairline)]">
                  <button
                    type="button"
                    onClick={onOpenGizaModal}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#e6b97a] text-[#0d0b14] rounded-md hover:bg-[#f0ca91] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>افتح الملف الكامل للهرم الأكبر ودليل الزيارة</span>
                    <ArrowUpLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
