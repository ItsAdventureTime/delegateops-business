import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const chart = readFileSync("src/components/ChartBackdrop.astro", "utf8");
const reader = readFileSync("src/components/HeroApprovalLedger.astro", "utf8");

describe("Chart motion", () => {
  it("anchors the chart to the small viewport with a legacy fallback", () => {
    expect(chart).toMatch(/height: 100vh;\s*height: 100svh;/);
    expect(chart).toContain('html:not([data-motion="off"])) .chart { position: fixed; overflow-x: clip; overflow-y: visible; }');
    expect(chart).toContain('overflow: clip;');
    expect(chart).toMatch(/@media print, \(forced-colors: active\).*\.chart \{ display: none;/);
  });

  it("moves opposing banks only when motion is allowed and updates them on story selection", () => {
    expect(chart).toContain("@media (prefers-reduced-motion: no-preference)");
    expect(chart).toContain('calc(0px - var(--bank-drift, 0px))');
    expect(chart).toContain('translateX(var(--bank-drift, 0px))');
    expect(chart).toContain('Math.sin(window.scrollY / 300)');
    expect(chart).toContain('banks.forEach(bank => bank.style.setProperty');
    expect(chart).toContain('if (drift === previousDrift) return;');
    expect(chart).toContain('animation: waypoint-pulse 3s ease-in-out infinite alternate');
    expect(chart).toContain('translate(530 340)');
    expect(chart).toContain('if (motionEnabled() && !frame)');
    expect(chart).toContain('attributeFilter: ["data-motion"]');
    expect(chart).toContain('reducedMotion.addEventListener("change", syncChartMotion)');
    expect(chart).toContain('window.removeEventListener("scroll", scheduleChart)');
    expect(chart).toContain('cancelAnimationFrame(frame)');
    expect(chart).toMatch(/@property --bank-drift\s*\{[^}]*inherits: false;/);
    expect(readFileSync("src/styles/ledger.css", "utf8")).toContain('min-height: 0; padding-bottom: 2.5rem');
    expect(chart).toContain("@supports (animation-timeline: scroll(root))");
    expect(reader).toContain('style.setProperty("--story-offset", `${index * 6}px`)');
  });

  it("ties supporting illustration feedback to controls and motion preferences", () => {
    const motion = readFileSync("src/styles/motion.css", "utf8");
    const enabled = motion.split('@media screen and (prefers-reduced-motion: no-preference)')[1];
    expect(enabled).toContain('html:not([data-motion="off"])');
    for (const state of [".inspect:is(:hover,:focus-visible)", ".projects details[open]", ".process:has(details[open])", "animation-timeline: --founder", "#revealed-email-container:not([hidden])"]) {
      expect(enabled).toContain(state);
    }
  });

  it("settles visible copy on view timelines only when motion is enabled", () => {
    const motion = readFileSync("src/styles/motion.css", "utf8");
    const enabled = motion.split('@media screen and (prefers-reduced-motion: no-preference)')[1];
    expect(enabled).toContain('@supports (view-timeline: --scene) and (animation-range: exit)');
    expect(enabled).toContain(':where(html:not([data-motion="off"]))');
    expect(enabled).toContain('animation-timeline: view();');
    expect(enabled).toContain('animation-range: entry 0% cover 20%;');
    expect(enabled).toContain(':focus-within { animation: none; }');
    expect(enabled).toContain('.stages [aria-current]::before');
    expect(enabled).toContain('.missing h1,.missing p');
    expect(motion.match(/@keyframes settle-copy\s*\{[\s\S]*?\n\}/)?.[0]).not.toMatch(/opacity|visibility/);
    expect(enabled).toContain(':where(a,button,summary):active');
  });

  it("keeps the same stroke and transition target across repeated disclosure toggles", () => {
    const layout = readFileSync("src/styles/ledger.css", "utf8");
    const motion = readFileSync("src/styles/motion.css", "utf8");
    const enabled = motion.split("@media screen and (prefers-reduced-motion: no-preference)")[1];
    expect(layout).not.toMatch(/\.toggle::after\s*\{[^}]*display:\s*none/);
    expect(layout).toContain("details[open] > summary .toggle::after { transform: rotate(0); }");
    expect(enabled).toMatch(/details::details-content\s*\{[^}]*content-visibility [^,;]*allow-discrete/);
    expect(enabled).toContain("details[open]::details-content { block-size: auto; }");
    expect(enabled).toMatch(/\.record\s*\{[^}]*display [^,;]*allow-discrete/);
    expect(enabled).not.toContain("details[open] > :not(summary)");
  });
});
