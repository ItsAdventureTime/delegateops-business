import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const motion = readFileSync("src/styles/motion.css", "utf8");
const layout = readFileSync("src/styles/site.css", "utf8");
const [keyframes, enabled] = motion.split("@media screen and (prefers-reduced-motion: no-preference)");

describe("Motion", () => {
  it("animates only when the device and the Motion switch both allow it", () => {
    expect(enabled.trimStart()).toMatch(/^\{\s*html:not\(\[data-motion="off"\]\) \{/);
    expect(keyframes).not.toMatch(/\b(?:animation|transition)\s*:/);
    expect(layout).not.toMatch(/(?:^|[\s;{])(?:animation|transition)(?:-[a-z-]+)?\s*:/m);
  });

  it("never hides text while it waits for an animation", () => {
    expect(motion).not.toMatch(/opacity|visibility:/);
  });

  it("gives every scroll effect a duration Firefox accepts", () => {
    const scroll = enabled.split("@supports (animation-timeline: view())")[1];
    for (const [rule] of scroll.matchAll(/animation: [^;]+;/g)) {
      if (rule !== "animation: none;") expect(rule).toContain(" 1ms ");
    }
  });

  it("moves pictures with the scroll and leaves text and controls where they are", () => {
    const scroll = enabled.split("@supports (animation-timeline: view())")[1];
    for (const [, target] of scroll.matchAll(/& ([^{}]+) \{[^}]*animation: /g)) {
      expect(target).toMatch(/\.(?:world|model|ledger-mark)\b/);
    }
  });

  it("moves the camera and the tags with the same timing", () => {
    expect(enabled).toMatch(/\.stage :is\(\.world, \.tag\) \{ transition: translate [^;]*, scale /);
  });

  it("turns the same plus into a minus with motion on or off", () => {
    expect(layout).toContain("details[open] > summary .toggle::after { transform: rotate(0); }");
    expect(layout).not.toMatch(/\.toggle::after\s*\{[^}]*display:\s*none/);
    expect(enabled).toMatch(/details::details-content\s*\{[^}]*content-visibility [^,;]*allow-discrete/);
  });
});
