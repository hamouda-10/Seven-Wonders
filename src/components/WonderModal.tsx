import { useEffect } from "react";
import {
  X,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  BookmarkCheck,
  MapPin,
  Compass,
} from "lucide-react";
import { WonderItem } from "../data/wondersData";
import { EditorialImage } from "./EditorialImage";

interface WonderModalProps {
  wonder: WonderItem | null;
  onClose: () => void;
  onSelectWonder: (id: string) => void;
  allWonders: WonderItem[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function WonderModal({
  wonder,
  onClose,
  onSelectWonder,
  allWonders,
  savedIds,
  onToggleSave,
}: WonderModalProps) {
  useEffect(() => {
    if (!wonder) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const idx = allWonders.findIndex((w) => w.id === wonder.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === "ArrowLeft"
            ? (idx + 1) % allWonders.length
            : (idx - 1 + allWonders.length) % allWonders.length;
        onSelectWonder(allWonders[nextIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [wonder, onClose, allWonders, onSelectWonder]);

  if (!wonder) return null;

  const currentIdx = allWonders.findIndex((w) => w.id === wonder.id);
  const prevWonder =
    allWonders[(currentIdx - 1 + allWonders.length) % allWonders.length];
  const nextWonder = allWonders[(currentIdx + 1) % allWonders.length];
  const isSaved = savedIds.includes(wonder.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wonder-modal-title"
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[100svh] sm:max-h-[92vh] overflow-y-auto bg-[#120f1c] border border-[var(--hairline-strong)] sm:rounded-xl text-[#f6ecf2] shadow-2xl"
      >
        {/* Sticky modal utility header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#120f1c]/95 backdrop-blur-md border-b border-[var(--hairline)]">
          <div className="flex items-center gap-3 text-xs text-[#b9a9b5] tabular-nums truncate">
            <span className="text-[#e6b97a]">سجل {wonder.accessionNo}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{wonder.country}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{wonder.era}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(wonder.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? "bg-[#e6b97a] text-[#0d0b14]"
                  : "bg-[#1c1829] text-[#f6ecf2] hover:bg-[#272138] border border-[var(--hairline-strong)]"
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  <span>مُضافة إلى رحلتك</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>أضف إلى رحلتك</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق نافذة التفاصيل"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#b9a9b5] hover:text-[#f6ecf2] hover:bg-[#1c1829] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Full-bleed museum image presentation */}
        <figure className="relative bg-[#0d0b14]">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <EditorialImage
              src={wonder.image}
              alt={wonder.title}
              title={wonder.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="px-5 sm:px-8 py-3 text-xs text-[#b9a9b5] border-b border-[var(--hairline)] font-editorial">
            {wonder.imageCaption}
          </figcaption>
        </figure>

        {/* Main Curatorial Content */}
        <div className="px-5 sm:px-10 py-8 sm:py-10 space-y-10">
          {/* Header Block */}
          <header className="space-y-3 border-b border-[var(--hairline)] pb-8">
            <p className="text-xs text-[#e6b97a] tracking-wide">
              {wonder.statusLabel}
            </p>
            <h2
              id="wonder-modal-title"
              className="font-editorial text-3xl sm:text-5xl font-bold text-[#f6ecf2] text-balance leading-tight"
            >
              {wonder.title}
            </h2>
            <p className="text-base sm:text-lg text-[#c9b9c4] leading-relaxed max-w-3xl">
              {wonder.subtitle}
            </p>
          </header>

          {/* Two-column editorial reading layout + Museum Accession Metadata */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Story & Architectural Secrets (7 cols) */}
            <div className="lg:col-span-7 space-y-9">
              <section className="space-y-4">
                <h3 className="font-editorial text-2xl text-[#f6ecf2]">
                  الحكاية عبر العصور
                </h3>
                <div className="space-y-4 text-[15px] sm:text-base leading-[1.9] text-[#ded2da]">
                  {wonder.story.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {/* Editorial Pull Quote */}
              <blockquote className="py-6 border-y border-[var(--hairline-strong)] space-y-2">
                <p className="font-editorial text-xl sm:text-2xl italic text-[#f6ecf2] leading-relaxed">
                  «{wonder.quote.text}»
                </p>
                <footer className="text-xs text-[#b9a9b5]">
                  — {wonder.quote.author}
                </footer>
              </blockquote>

              {/* Architectural Secrets */}
              <section className="space-y-4">
                <h3 className="font-editorial text-2xl text-[#f6ecf2]">
                  الأسرار المعمارية والهندسية
                </h3>
                <ol className="space-y-4">
                  {wonder.architecturalSecrets.map((secret, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 pb-4 border-b border-[var(--hairline)] last:border-b-0 last:pb-0"
                    >
                      <span className="font-editorial text-lg text-[#e6b97a] tabular-nums shrink-0 leading-7">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <p className="text-[15px] leading-[1.85] text-[#d4c5d0]">
                        {secret}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            {/* Museum Accession Metadata & Tourism Guide (5 cols) */}
            <aside className="lg:col-span-5 space-y-8">
              {/* Accession Definition List */}
              <div className="bg-[#171323] border border-[var(--hairline)] rounded-lg p-6 space-y-5">
                <h3 className="font-editorial text-xl text-[#f6ecf2] pb-3 border-b border-[var(--hairline)]">
                  البطاقة الأثرية والمعمارية
                </h3>
                <dl className="divide-y divide-[var(--hairline)] text-sm">
                  <div className="py-3 first:pt-0 grid grid-cols-3 gap-3">
                    <dt className="text-[#9e8e9c]">الموقع</dt>
                    <dd className="col-span-2 text-[#f6ecf2]">
                      {wonder.city}، {wonder.country}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-[#9e8e9c]">تاريخ التشييد</dt>
                    <dd className="col-span-2 text-[#f6ecf2] tabular-nums">
                      {wonder.era}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-[#9e8e9c]">الحضارة</dt>
                    <dd className="col-span-2 text-[#f6ecf2]">
                      {wonder.civilization}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-[#9e8e9c]">الأبعاد</dt>
                    <dd className="col-span-2 text-[#f6ecf2] leading-relaxed">
                      {wonder.dimensions}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-[#9e8e9c]">مواد البناء</dt>
                    <dd className="col-span-2 text-[#f6ecf2] leading-relaxed">
                      {wonder.materials}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="text-[#9e8e9c]">تراث اليونسكو</dt>
                    <dd className="col-span-2 text-[#f6ecf2] tabular-nums">
                      مُدرج عام {wonder.unescoYear}
                    </dd>
                  </div>
                  <div className="py-3 last:pb-0 grid grid-cols-3 gap-3">
                    <dt className="text-[#9e8e9c]">أفضل موسم</dt>
                    <dd className="col-span-2 text-[#e6b97a]">
                      {wonder.bestSeason} ({wonder.suggestedDays} أيام مقترحة)
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Visitor & Tourism Tips */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#e6b97a]">
                  <Compass className="w-4 h-4" />
                  <h3 className="font-editorial text-xl text-[#f6ecf2]">
                    دليل الزائر والسياحة
                  </h3>
                </div>
                <ul className="space-y-3 text-sm leading-[1.85] text-[#d4c5d0]">
                  {wonder.tourismTips.map((tip, idx) => (
                    <li
                      key={idx}
                      className="pb-3 border-b border-[var(--hairline)] last:border-b-0 last:pb-0"
                    >
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nearby Heritage Sites */}
              <div className="space-y-3 pt-2 border-t border-[var(--hairline)]">
                <div className="flex items-center gap-2 text-xs text-[#b9a9b5]">
                  <MapPin className="w-3.5 h-3.5 text-[#c98a7c]" />
                  <span>معالم تاريخية قريبة تستحق الزيارة</span>
                </div>
                <p className="text-sm text-[#f6ecf2]/90 leading-relaxed">
                  {wonder.nearbySites.join("  ·  ")}
                </p>
              </div>
            </aside>
          </div>
        </div>

        {/* Prev / Next Museum Chapter Navigation */}
        <footer className="flex items-center justify-between gap-4 px-5 sm:px-10 py-5 border-t border-[var(--hairline)] bg-[#0f0c18]">
          <button
            type="button"
            onClick={() => onSelectWonder(prevWonder.id)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#d4c5d0] hover:text-[#ffe9a6] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
            <span>السابق: {prevWonder.title}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectWonder(nextWonder.id)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#d4c5d0] hover:text-[#ffe9a6] transition-colors cursor-pointer"
          >
            <span>التالي: {nextWonder.title}</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </footer>
      </article>
    </div>
  );
}
