import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpLeft,
  Bookmark,
  BookmarkCheck,
  Search,
  ArrowUp,
} from "lucide-react";
import { QasrLanternHero } from "./components/QasrLanternHero";
import { EditorialImage } from "./components/EditorialImage";
import { WonderModal } from "./components/WonderModal";
import { AncientWondersArchive } from "./components/AncientWondersArchive";
import { HistoricalTimeline } from "./components/HistoricalTimeline";
import { TourismPlanner } from "./components/TourismPlanner";
import {
  ANCIENT_WONDERS,
  WONDERS_DATA,
  WonderRegion,
} from "./data/wondersData";

type RegionFilter = "الكل" | WonderRegion;

const REGION_FILTERS: RegionFilter[] = [
  "الكل",
  "الشرق الأوسط وآسيا",
  "أوروبا",
  "الأمريكتان",
];

// Exact canonical order of the 7 New Wonders (2007 global vote)
const NEW_WONDERS_ORDER = [
  "great-wall",
  "petra",
  "colosseum",
  "chichen-itza",
  "machu-picchu",
  "taj-mahal",
  "christ-redeemer",
];

const STORAGE_KEY = "qasr_saved_wonders_v1";

function loadSavedWonders(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return ["giza", "petra"];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === "string");
    }
    return ["giza", "petra"];
  } catch {
    return ["giza", "petra"];
  }
}

export default function App() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeWonderId, setActiveWonderId] = useState<string | null>(null);
  const [selectedAncientId, setSelectedAncientId] = useState<string>(
    ANCIENT_WONDERS[0].id
  );
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedWonders());
  const [showStickyNav, setShowStickyNav] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [savedIds]);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(window.innerHeight * 0.82, 460);
      setShowStickyNav(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const newWondersOrdered = useMemo(() => {
    return NEW_WONDERS_ORDER.map((id) =>
      WONDERS_DATA.find((w) => w.id === id)
    ).filter((w): w is (typeof WONDERS_DATA)[number] => Boolean(w));
  }, []);

  const filteredNewWonders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return newWondersOrdered.filter((wonder) => {
      const matchesRegion =
        regionFilter === "الكل" || wonder.region === regionFilter;
      if (!matchesRegion) return false;
      if (!q) return true;
      return (
        wonder.title.toLowerCase().includes(q) ||
        wonder.country.toLowerCase().includes(q) ||
        wonder.city.toLowerCase().includes(q) ||
        wonder.civilization.toLowerCase().includes(q) ||
        wonder.summary.toLowerCase().includes(q)
      );
    });
  }, [newWondersOrdered, regionFilter, searchQuery]);

  const activeWonder = useMemo(
    () => WONDERS_DATA.find((w) => w.id === activeWonderId) ?? null,
    [activeWonderId]
  );

  const toggleSaveWonder = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyRoute = (ids: string[]) => {
    setSavedIds(ids);
    const plannerEl = document.getElementById("planner");
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const jumpToAncient = (ancientId: string) => {
    setSelectedAncientId(ancientId);
    const el = document.getElementById("ancient");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const showLeadFeature =
    regionFilter === "الكل" &&
    searchQuery.trim() === "" &&
    filteredNewWonders.length > 0;
  const leadWonder = showLeadFeature ? filteredNewWonders[0] : null;
  const gridWonders = showLeadFeature
    ? filteredNewWonders.slice(1)
    : filteredNewWonders;

  return (
    <div className="min-h-screen bg-[#0d0b14] text-[#f6ecf2]">
      {/* Sticky Curatorial Top Bar — appears only after scrolling past the Qasr Lantern Hero */}
      <header
        dir="rtl"
        className={`fixed top-0 inset-x-0 z-30 bg-[#0d0b14]/92 backdrop-blur-md border-b border-[var(--hairline)] transition-all duration-300 ${
          showStickyNav
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-editorial text-2xl font-bold text-[#f6ecf2] hover:text-[#ffe9a6] transition-colors whitespace-nowrap shrink-0"
          >
            قصر
          </a>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav
            aria-label="التنقل بين أقسام الموسوعة"
            className="hidden md:flex items-center gap-7 text-sm text-[#c4b4c0]"
          >
            <a
              href="#overview"
              className="hover:text-[#f6ecf2] transition-colors whitespace-nowrap shrink-0"
            >
              الدليل الكامل
            </a>
            <a
              href="#ancient"
              className="hover:text-[#f6ecf2] transition-colors whitespace-nowrap shrink-0"
            >
              العجائب القديمة
            </a>
            <a
              href="#wonders"
              className="hover:text-[#f6ecf2] transition-colors whitespace-nowrap shrink-0"
            >
              العجائب الجديدة
            </a>
            <a
              href="#timeline"
              className="hover:text-[#f6ecf2] transition-colors whitespace-nowrap shrink-0"
            >
              الخط الزمني
            </a>
            <a
              href="#tourism"
              className="hover:text-[#f6ecf2] transition-colors whitespace-nowrap shrink-0"
            >
              دليل السياحة
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <a
            href="#planner"
            className="px-4 py-2 text-xs font-medium bg-[#e6b97a] text-[#0d0b14] rounded-md hover:bg-[#f0ca91] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            مخطط رحلتك ({savedIds.length})
          </a>
        </div>
      </header>

      {/* ====================================================================
          HERO: EXACT QASR LANTERN ARCADE INTERACTIVE SCENE
          ==================================================================== */}
      <QasrLanternHero />

      {/* ====================================================================
          MAIN MUSEUM & TOURISM EDITORIAL CONTENT (RTL ARABIC)
          ==================================================================== */}
      <main dir="rtl">
        {/* SECTION 0: CURATORIAL OVERVIEW & COMPLETE TWO-LIST DIRECTORY */}
        <section
          id="overview"
          className="py-24 sm:py-32 max-w-7xl mx-auto px-6 sm:px-10 space-y-16"
        >
          <div className="max-w-3xl space-y-5">
            <p className="text-xs text-[#e6b97a] tracking-wide">
              موسوعة قصر للتاريخ والسياحة · الدليل الشامل للقائمتين
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f6ecf2] text-balance leading-[1.2]">
              عجائب الدنيا السبع: بين القائمة الإغريقية القديمة والقائمة العالمية
              الجديدة
            </h2>
            <p className="text-base leading-[1.95] text-[#d4c5d0]">
              تتوزع عجائب الدنيا السبع تاريخياً على قائمتين خالِدتين: القائمة
              الإغريقية القديمة التي رصدت سبعة صروح أسطورية حول حوض البحر الأبيض
              المتوسط — ولم يبقَ منها صامداً سوى الهرم الأكبر بالجيزة — ثم القائمة
              الحديثة التي اختارها أكثر من مئة مليون مصوّت حول العالم عام 2007.
              اضغط على أي معلم في الفهرس أدناه للانتقال مباشرة إلى حكايته وصورته.
            </p>
          </div>

          {/* Clean Side-by-Side Directory of the 7 Ancient & 7 New Wonders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Ancient 7 Directory */}
            <div className="bg-[#151220] border border-[var(--hairline)] rounded-lg p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
                  <div>
                    <p className="text-xs text-[#e6b97a]">
                      القائمة الإغريقية حول المتوسط
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#f6ecf2] mt-1">
                      عجائب الدنيا السبع القديمة
                    </h3>
                  </div>
                  <span className="text-xs text-[#9c8c99] tabular-nums shrink-0">
                    7 معالم
                  </span>
                </div>

                <ol className="divide-y divide-[var(--hairline)]">
                  {ANCIENT_WONDERS.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => jumpToAncient(item.id)}
                        className="w-full text-right py-3 flex items-baseline justify-between gap-3 hover:text-[#ffe9a6] transition-colors cursor-pointer group"
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span className="font-editorial text-sm text-[#e6b97a] tabular-nums shrink-0">
                            {item.order}
                          </span>
                          <span className="text-sm sm:text-[15px] text-[#f6ecf2] group-hover:text-[#ffe9a6] transition-colors truncate">
                            {item.title}
                          </span>
                          <span className="text-xs text-[#9c8c99] shrink-0">
                            ({item.country})
                          </span>
                        </span>
                        <span
                          className={`text-[11px] shrink-0 whitespace-nowrap ${
                            item.status === "باقية حتى اليوم"
                              ? "text-[#e6b97a]"
                              : "text-[#8a7a88]"
                          }`}
                        >
                          {item.status === "باقية حتى اليوم"
                            ? "الوحيدة الباقية"
                            : "مفقودة"}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              <a
                href="#ancient"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e6b97a] hover:text-[#ffe9a6] transition-colors pt-3 border-t border-[var(--hairline)]"
              >
                <span>استعرض الأرشيف المصوّر للعجائب القديمة</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* New 7 Directory */}
            <div className="bg-[#151220] border border-[var(--hairline)] rounded-lg p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
                  <div>
                    <p className="text-xs text-[#c98a7c]">
                      تصويت عالمي عام 2007
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#f6ecf2] mt-1">
                      عجائب الدنيا السبع الجديدة
                    </h3>
                  </div>
                  <span className="text-xs text-[#9c8c99] tabular-nums shrink-0">
                    7 معالم
                  </span>
                </div>

                <ol className="divide-y divide-[var(--hairline)]">
                  {newWondersOrdered.map((item, idx) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setActiveWonderId(item.id)}
                        className="w-full text-right py-3 flex items-baseline justify-between gap-3 hover:text-[#ffe9a6] transition-colors cursor-pointer group"
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span className="font-editorial text-sm text-[#e6b97a] tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm sm:text-[15px] text-[#f6ecf2] group-hover:text-[#ffe9a6] transition-colors truncate">
                            {item.title}
                          </span>
                          <span className="text-xs text-[#9c8c99] shrink-0">
                            ({item.country})
                          </span>
                        </span>
                        <span className="text-[11px] text-[#b9a9b5] group-hover:text-[#e6b97a] shrink-0 whitespace-nowrap">
                          افتح الحكاية
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              <a
                href="#wonders"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e6b97a] hover:text-[#ffe9a6] transition-colors pt-3 border-t border-[var(--hairline)]"
              >
                <span>تصفح معرض عجائب الدنيا السبع الجديدة</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 1: THE SEVEN WONDERS OF THE ANCIENT WORLD (ILLUSTRATED ARCHIVE) */}
        <AncientWondersArchive
          selectedId={selectedAncientId}
          onSelectId={setSelectedAncientId}
          onOpenGizaModal={() => setActiveWonderId("giza")}
        />

        {/* SECTION 2: THE SEVEN NEW WONDERS OF THE WORLD (2007 GLOBAL VOTE) */}
        <section
          id="wonders"
          className="py-24 sm:py-32 border-t border-[var(--hairline)]"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-12">
            {/* Gallery Header + Interactive Controls */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <p className="text-xs text-[#e6b97a] tracking-wide">
                  القسم الثاني · القائمة الحديثة المختارة بتصويت عالمي عام 2007
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#f6ecf2] text-balance leading-tight">
                  عجائب الدنيا السبع الجديدة
                </h2>
                <p className="text-base text-[#b9a9b5] leading-[1.9]">
                  سبعة معالم تاريخية ومعمارية بارزة حول القارات؛ اضغط على أي
                  معلم لقراءة حكايته التاريخية الكاملة وأسراره الهندسية ودليل
                  السياحة إليه.
                </p>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div
                  role="group"
                  aria-label="تصفية العجائب الجديدة حسب القارة"
                  className="flex flex-wrap items-center gap-1 p-1 bg-[#171323] border border-[var(--hairline)] rounded-lg"
                >
                  {REGION_FILTERS.map((region) => {
                    const active = regionFilter === region;
                    return (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setRegionFilter(region)}
                        className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? "bg-[#e6b97a] text-[#0d0b14]"
                            : "text-[#c4b4c0] hover:text-[#f6ecf2]"
                        }`}
                      >
                        {region}
                      </button>
                    );
                  })}
                </div>

                <label className="relative flex items-center">
                  <span className="sr-only">ابحث في عجائب الدنيا الجديدة</span>
                  <Search className="w-4 h-4 text-[#9c8c99] absolute right-3.5 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث بالاسم أو البلد..."
                    className="w-full sm:w-52 pr-10 pl-3.5 py-2.5 text-xs bg-[#171323] border border-[var(--hairline)] focus:border-[#e6b97a]/70 rounded-lg text-[#f6ecf2] placeholder:text-[#8a7a88] outline-none transition-colors"
                  />
                </label>
              </div>
            </div>

            {/* Empty State when search matches nothing */}
            {filteredNewWonders.length === 0 ? (
              <div className="py-20 text-center bg-[#151220] border border-[var(--hairline)] rounded-lg space-y-4">
                <p className="font-editorial text-2xl text-[#f6ecf2]">
                  لم نجد معلماً يطابق «{searchQuery}»
                </p>
                <p className="text-sm text-[#b9a9b5]">
                  جرّب البحث باسم دولة مثل الأردن أو الصين أو إيطاليا أو الهند أو
                  بيرو أو المكسيك أو البرازيل.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRegionFilter("الكل");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#e6b97a] text-[#0d0b14] rounded-md hover:bg-[#f0ca91] transition-colors cursor-pointer"
                >
                  عرض جميع العجائب السبع الجديدة
                </button>
              </div>
            ) : (
              <div className="space-y-10">
                {/* TIER 1: Lead New Wonder Feature */}
                {leadWonder && (
                  <article className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#151220] border border-[var(--hairline)] rounded-lg overflow-hidden">
                    <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px]">
                      <EditorialImage
                        src={leadWonder.image}
                        alt={leadWonder.title}
                        title={leadWonder.title}
                        loading="eager"
                        className="w-full h-full object-cover lg:absolute lg:inset-0"
                      />
                    </div>

                    <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-7">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3 text-xs text-[#b9a9b5] tabular-nums">
                          <span className="text-[#e6b97a]">
                            01 · {leadWonder.country}
                          </span>
                          <span>{leadWonder.era}</span>
                        </div>

                        <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#f6ecf2] leading-tight">
                          {leadWonder.title}
                        </h3>

                        <p className="text-xs text-[#c98a7c]">
                          {leadWonder.statusLabel}
                        </p>

                        <p className="text-sm sm:text-[15px] leading-[1.9] text-[#d4c5d0]">
                          {leadWonder.summary}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-[var(--hairline)] flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveWonderId(leadWonder.id)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#e6b97a] text-[#0d0b14] rounded-md hover:bg-[#f0ca91] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>اقرأ الحكاية والتفاصيل</span>
                          <ArrowUpLeft className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleSaveWonder(leadWonder.id)}
                          aria-label={
                            savedIds.includes(leadWonder.id)
                              ? `إزالة ${leadWonder.title} من خطة الرحلة`
                              : `إضافة ${leadWonder.title} إلى خطة الرحلة`
                          }
                          className="inline-flex items-center gap-1.5 text-xs text-[#c4b4c0] hover:text-[#ffe9a6] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {savedIds.includes(leadWonder.id) ? (
                            <>
                              <BookmarkCheck className="w-4 h-4 text-[#e6b97a]" />
                              <span className="text-[#e6b97a]">في رحلتك</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-4 h-4" />
                              <span>حفظ للرحلة</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {/* TIER 2: Curated 2-Column Museum Catalog Grid for the remaining 6 New Wonders */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {gridWonders.map((wonder) => {
                    const orderNum =
                      NEW_WONDERS_ORDER.indexOf(wonder.id) + 1;
                    const isSaved = savedIds.includes(wonder.id);
                    return (
                      <article
                        key={wonder.id}
                        className="group flex flex-col justify-between bg-[#151220] border border-[var(--hairline)] hover:border-[var(--hairline-strong)] rounded-lg overflow-hidden transition-colors"
                      >
                        <div>
                          <button
                            type="button"
                            onClick={() => setActiveWonderId(wonder.id)}
                            aria-label={`استعراض تفاصيل ${wonder.title}`}
                            className="block w-full aspect-[16/10] overflow-hidden bg-[#0d0b14] cursor-pointer text-right"
                          >
                            <EditorialImage
                              src={wonder.image}
                              alt={wonder.title}
                              title={wonder.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </button>

                          <div className="p-6 sm:p-7 space-y-3.5">
                            <div className="flex items-center justify-between gap-3 text-xs text-[#9c8c99] tabular-nums">
                              <span>
                                <span className="text-[#e6b97a]">
                                  {String(orderNum).padStart(2, "0")}
                                </span>
                                <span aria-hidden="true"> · </span>
                                {wonder.country}
                                <span aria-hidden="true"> · </span>
                                {wonder.city}
                              </span>
                              <span className="shrink-0">{wonder.era}</span>
                            </div>

                            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f6ecf2] leading-snug">
                              <button
                                type="button"
                                onClick={() => setActiveWonderId(wonder.id)}
                                className="text-right hover:text-[#ffe9a6] transition-colors cursor-pointer"
                              >
                                {wonder.title}
                              </button>
                            </h3>

                            <p className="text-sm leading-[1.85] text-[#c4b4c0]">
                              {wonder.summary}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 sm:px-7 py-4 border-t border-[var(--hairline)] flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setActiveWonderId(wonder.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e6b97a] hover:text-[#ffe9a6] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>الحكاية والأسرار المعمارية</span>
                            <ArrowUpLeft className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSaveWonder(wonder.id)}
                            className="inline-flex items-center gap-1.5 text-xs text-[#b9a9b5] hover:text-[#f6ecf2] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {isSaved ? (
                              <>
                                <BookmarkCheck className="w-4 h-4 text-[#e6b97a]" />
                                <span className="text-[#e6b97a]">في رحلتك</span>
                              </>
                            ) : (
                              <>
                                <Bookmark className="w-4 h-4" />
                                <span>أضف لرحلتك</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE HISTORICAL TIMELINE */}
        <HistoricalTimeline
          onOpenWonder={(wonderId) => setActiveWonderId(wonderId)}
        />

        {/* SECTION 4: CULTURAL TOURISM GUIDE & PERSONAL ITINERARY PLANNER */}
        <TourismPlanner
          savedIds={savedIds}
          onToggleSave={toggleSaveWonder}
          onApplyRoute={applyRoute}
          onClearSaved={() => setSavedIds([])}
          onOpenWonder={(id) => setActiveWonderId(id)}
        />
      </main>

      {/* QUIET EDITORIAL MUSEUM FOOTER */}
      <footer
        dir="rtl"
        className="border-t border-[var(--hairline)] bg-[#0a0810] py-14"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-5">
            <a
              href="#top"
              aria-label="العودة إلى بوابة قصر"
              className="font-monogram text-5xl text-[#e6b97a] leading-none hover:text-[#ffe9a6] transition-colors"
            >
              Q
            </a>
            <div className="space-y-1">
              <div className="font-editorial text-xl text-[#f6ecf2]">
                قصر · موسوعة عجائب الدنيا والسياحة والتاريخ
              </div>
              <p className="text-xs text-[#9c8c99]">
                توثيق ثقافي ومعماري لعجائب الدنيا السبع القديمة والجديدة ومسارات
                السفر التاريخي.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#b9a9b5]">
            <a href="#overview" className="hover:text-[#f6ecf2] transition-colors">
              الدليل الكامل
            </a>
            <a href="#ancient" className="hover:text-[#f6ecf2] transition-colors">
              العجائب القديمة
            </a>
            <a href="#wonders" className="hover:text-[#f6ecf2] transition-colors">
              العجائب الجديدة
            </a>
            <a href="#timeline" className="hover:text-[#f6ecf2] transition-colors">
              الخط الزمني
            </a>
            <a href="#tourism" className="hover:text-[#f6ecf2] transition-colors">
              السياحة
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#e6b97a] hover:text-[#ffe9a6] transition-colors"
            >
              <span>العودة للفانوس</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* MUSEUM ACCESSION DETAIL MODAL */}
      <WonderModal
        wonder={activeWonder}
        onClose={() => setActiveWonderId(null)}
        onSelectWonder={(id) => setActiveWonderId(id)}
        allWonders={WONDERS_DATA}
        savedIds={savedIds}
        onToggleSave={toggleSaveWonder}
      />
    </div>
  );
}
