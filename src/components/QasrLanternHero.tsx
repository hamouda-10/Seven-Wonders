import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const SKY_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_092842_21c23a83-852d-488c-be8e-09434b6bc970.png&w=2688&q=85";

const ARCADE_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_092851_636d2bca-adf5-470e-ad78-aeba2b9a59b9.png&w=2688&q=85";

const STATUE_URL =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_092859_29381ed5-b5f0-4343-8606-3fc0734faea9.png&w=2048&q=85";

interface CorniceLink {
  label: string;
  href: string;
  dataX: number;
}

const CORNICE_LINKS: CorniceLink[] = [
  { label: "رحلتك", href: "#planner", dataX: 135.7 },
  { label: "السياحة", href: "#tourism", dataX: 242.6 },
  { label: "التاريخ", href: "#timeline", dataX: 360.7 },
  { label: "القديمة", href: "#ancient", dataX: 1013.9 },
  { label: "العجائب", href: "#wonders", dataX: 1115.2 },
  { label: "المقدمة", href: "#overview", dataX: 1229.8 },
];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function measureBaseRatio(fontDeclaration: string): number {
  if (typeof document === "undefined") return 0.78;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return 0.78;
  ctx.font = fontDeclaration;
  const metrics = ctx.measureText("Hxg");
  const a = metrics.fontBoundingBoxAscent;
  const d = metrics.fontBoundingBoxDescent;
  if (typeof a === "number" && typeof d === "number" && a + d > 0) {
    return ((100 - (a + d)) / 2 + a) / 100;
  }
  return 0.78;
}

export function QasrLanternHero() {
  const stageRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const litRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);
  const monoRef = useRef<HTMLAnchorElement | null>(null);
  const navLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const layerRefs = useRef<
    { el: HTMLDivElement; k: number; halfWidth: number }[]
  >([]);

  const [ready, setReady] = useState(false);
  const [orbVisible, setOrbVisible] = useState(false);
  const loadedCountRef = useRef(0);

  // Register layer elements cleanly on each render
  const registerLayer = (
    el: HTMLDivElement | null,
    index: number,
    k: number,
    halfWidth: number
  ) => {
    if (el) {
      layerRefs.current[index] = { el, k, halfWidth };
    }
  };

  useEffect(() => {
    const failsafe = window.setTimeout(() => {
      setReady(true);
    }, 2500);
    return () => window.clearTimeout(failsafe);
  }, []);

  const handleImageSettled = () => {
    loadedCountRef.current += 1;
    if (loadedCountRef.current >= 6) {
      setReady(true);
    }
  };

  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const lit = litRef.current;
    if (!stage || !frame || !lit) return;

    const metrics = {
      vw: stage.clientWidth || window.innerWidth,
      vh: stage.clientHeight || window.innerHeight,
      u: 1,
      fx: 0,
      fy: 0,
      halfVis: 720,
    };

    const target = { x: 720, y: 470 };
    const pos = { x: 720, y: 470 };
    let par = 0;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let isReducedMotion = reducedMotionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
      if (isReducedMotion) {
        par = 0;
      }
    };
    reducedMotionQuery.addEventListener("change", onMotionChange);

    const applyMaskAndParallax = () => {
      const mx = (pos.x + 400) * metrics.u;
      const my = pos.y * metrics.u;
      lit.style.setProperty("--mx", `${mx.toFixed(2)}px`);
      lit.style.setProperty("--my", `${my.toFixed(2)}px`);

      for (let i = 0; i < layerRefs.current.length; i++) {
        const item = layerRefs.current[i];
        if (!item) continue;
        if (isReducedMotion) {
          item.el.style.setProperty("--tx", "0px");
        } else {
          const lim =
            item.halfWidth === Infinity
              ? Infinity
              : Math.max(0, item.halfWidth - metrics.halfVis);
          const shiftUnits = clamp(item.k * par, -lim, lim);
          item.el.style.setProperty(
            "--tx",
            `${(shiftUnits * metrics.u).toFixed(2)}px`
          );
        }
      }
    };

    const layout = () => {
      const vw = stage.clientWidth || window.innerWidth;
      const vh = stage.clientHeight || window.innerHeight;
      const extra = Math.min(250, Math.max(0, (vw / vh - 1.6) * 400));
      const u = Math.max(vw / (1440 + extra), vh / 960);
      const fx = (vw - 1440 * u) / 2;
      const fy = Math.min(0, Math.max(vh - 960 * u, vh - 900 * u, -90 * u));
      const halfVis = vw / (2 * u);
      const radius = Math.min(320 * u, 0.45 * Math.min(vw, 1.2 * vh));

      metrics.vw = vw;
      metrics.vh = vh;
      metrics.u = u;
      metrics.fx = fx;
      metrics.fy = fy;
      metrics.halfVis = halfVis;

      stage.style.setProperty("--u", `${u}`);
      lit.style.setProperty("--r", `${radius.toFixed(2)}px`);
      frame.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0)`;

      // Position cornice navigation links
      const isSmall = vw < 820 || vw / vh < 1.05;
      const navBaseRatio = measureBaseRatio('300 100px "Cairo", "Montserrat", sans-serif');
      const links = navLinksRef.current.filter(
        (el): el is HTMLAnchorElement => el !== null
      );

      if (!isSmall) {
        const nu = clamp(u, 0.62, 1.6);
        const fontSize = 19.2 * nu;
        const baselineY = Math.max(
          fy + 54.1 * u,
          16 + fontSize * navBaseRatio
        );
        const top = baselineY - fontSize * navBaseRatio;

        links.forEach((link, idx) => {
          const item = CORNICE_LINKS[idx];
          link.style.fontSize = `${fontSize.toFixed(2)}px`;
          link.style.left = `${(fx + item.dataX * u).toFixed(2)}px`;
          link.style.top = `${top.toFixed(2)}px`;
        });
      } else {
        const fontSize = clamp(vw / 30, 11.5, 15);
        links.forEach((link) => {
          link.style.fontSize = `${fontSize.toFixed(2)}px`;
        });
        const widths = links.map((link) => link.getBoundingClientRect().width);
        const totalWidth = widths.reduce((sum, w) => sum + w, 0);
        const gap = clamp((vw - 24 - totalWidth) / 5, 6, 26);
        let cursorX = (vw - totalWidth - 5 * gap) / 2;

        links.forEach((link, idx) => {
          link.style.left = `${cursorX.toFixed(2)}px`;
          link.style.top = "22px";
          cursorX += widths[idx] + gap;
        });
      }

      // Position Q monogram on the pool edge below the plinth
      const mono = monoRef.current;
      if (mono) {
        const monoBaseRatio = measureBaseRatio('400 100px "Italianno", cursive');
        const qfs = Math.max(vh < 420 ? 28 : 34, 50 * u);
        const monoLeft = fx + 725 * u;
        const monoTop = Math.min(
          fy + 791 * u + 0.56 * qfs - monoBaseRatio * qfs,
          vh - qfs - 18
        );
        mono.style.fontSize = `${qfs.toFixed(2)}px`;
        mono.style.left = `${monoLeft.toFixed(2)}px`;
        mono.style.top = `${monoTop.toFixed(2)}px`;
      }

      applyMaskAndParallax();
    };

    layout();

    const onResize = () => layout();
    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => layout());
    }

    const updatePointer = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const insideStage =
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right;

      if (!insideStage) {
        setOrbVisible(false);
        return;
      }

      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      target.x = (localX - metrics.fx) / metrics.u;
      target.y = (localY - metrics.fy) / metrics.u;

      if (e.pointerType === "mouse") {
        if (orbRef.current) {
          orbRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        }
        setOrbVisible(true);
      } else {
        setOrbVisible(false);
      }
    };

    const hideOrb = () => setOrbVisible(false);

    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerdown", updatePointer, { passive: true });
    window.addEventListener("scroll", hideOrb, { passive: true });
    document.addEventListener("pointerleave", hideOrb);
    document.addEventListener("mouseleave", hideOrb);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (isReducedMotion) {
        pos.x = target.x;
        pos.y = target.y;
        par = 0;
      } else {
        const k = 1 - Math.exp(-dt / 0.13);
        pos.x += (target.x - pos.x) * k;
        pos.y += (target.y - pos.y) * k;

        const kp = 1 - Math.exp(-dt / 0.18);
        par += (pos.x - 720 - par) * kp;
      }

      applyMaskAndParallax();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerdown", updatePointer);
      window.removeEventListener("scroll", hideOrb);
      document.removeEventListener("pointerleave", hideOrb);
      document.removeEventListener("mouseleave", hideOrb);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <section
      id="top"
      ref={stageRef}
      className={`qasr-stage ${ready ? "is-ready" : ""}`}
      aria-label="بوابة قصر التفاعلية"
    >
      <h1 className="qasr-sr-only">
        قصر — موسوعة السياحة والتاريخ وعجائب الدنيا السبع
      </h1>

      {/* 1440 x 960 scaled design frame */}
      <div ref={frameRef} className="qasr-frame" aria-hidden="true">
        {/* Idle dark night stack */}
        <div id="qasr-dark" className="qasr-stack">
          <div
            className="qasr-layer sky"
            ref={(el) => registerLayer(el, 0, -0.28, 1120)}
          >
            <img
              src={SKY_URL}
              alt=""
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onLoad={handleImageSettled}
              onError={handleImageSettled}
            />
          </div>
          <div
            className="qasr-layer arcade"
            ref={(el) => registerLayer(el, 1, 0.175, 848.85)}
          >
            <img
              src={ARCADE_URL}
              alt=""
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onLoad={handleImageSettled}
              onError={handleImageSettled}
            />
          </div>
          <div
            className="qasr-layer statue"
            ref={(el) => registerLayer(el, 2, 0.079, Infinity)}
          >
            <img
              src={STATUE_URL}
              alt=""
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onLoad={handleImageSettled}
              onError={handleImageSettled}
            />
          </div>
        </div>

        {/* Full-color lit stack revealed by lantern mask */}
        <div id="qasr-lit" ref={litRef} className="qasr-stack">
          <div
            className="qasr-layer sky"
            ref={(el) => registerLayer(el, 3, -0.28, 1120)}
          >
            <img
              src={SKY_URL}
              alt=""
              referrerPolicy="no-referrer"
              onLoad={handleImageSettled}
              onError={handleImageSettled}
            />
          </div>
          <div
            className="qasr-layer arcade"
            ref={(el) => registerLayer(el, 4, 0.175, 848.85)}
          >
            <img
              src={ARCADE_URL}
              alt=""
              referrerPolicy="no-referrer"
              onLoad={handleImageSettled}
              onError={handleImageSettled}
            />
          </div>
          <div
            className="qasr-layer statue"
            ref={(el) => registerLayer(el, 5, 0.079, Infinity)}
          >
            <img
              src={STATUE_URL}
              alt=""
              referrerPolicy="no-referrer"
              onLoad={handleImageSettled}
              onError={handleImageSettled}
            />
          </div>
        </div>
      </div>

      {/* Seamless blend into editorial archive below */}
      <div className="qasr-bottom-seam" aria-hidden="true" />

      {/* Cornice Navigation — 6 concise links sitting directly on the carved stone cornice */}
      <nav className="qasr-nav" aria-label="التنقل الرئيسي">
        {CORNICE_LINKS.map((link, idx) => (
          <a
            key={link.href}
            href={link.href}
            ref={(el) => {
              navLinksRef.current[idx] = el;
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Script Q Monogram centered on the pool edge below the plinth */}
      <a
        ref={monoRef}
        href="#overview"
        className="qasr-mono"
        aria-label="الانتقال إلى موسوعة قصر لعجائب الدنيا والتاريخ"
        title="انزل لاستكشاف عجائب الدنيا السبع والتاريخ"
      >
        Q
      </a>

      {/* Quiet bottom scroll invitation */}
      <a
        href="#overview"
        dir="rtl"
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[4] inline-flex items-center gap-2 px-4 py-1.5 text-xs tracking-wide text-[#f6ecf2]/75 hover:text-[#ffe9a6] transition-colors whitespace-nowrap"
      >
        <span>حرّك الفانوس لإضاءة الرواق · انزل لاكتشاف عجائب الدنيا</span>
        <ChevronDown className="w-3.5 h-3.5 opacity-80" />
      </a>

      {/* Golden glowing lantern cursor orb */}
      <div
        ref={orbRef}
        className={`qasr-orb ${orbVisible ? "is-visible" : ""}`}
        aria-hidden="true"
      />
    </section>
  );
}
