import { describe, expect, it } from "vitest";
import { commercialSystems, educationalDemo } from "../src/data/ledger-content";

describe("Stories", () => {
  it("keeps existing project links and the classroom project separate", () => {
    expect(commercialSystems.map(({ id }) => id)).toEqual([
      "logistics", "medical-supplies", "auto-repair", "construction",
    ]);
    expect(educationalDemo.id).toBe("iron-district");
  });

  for (const project of commercialSystems) {
    it(`gives ${project.name} a complete reading path`, () => {
      expect(project.question[0].trim()).toBeTruthy();
      expect(project.question[1]).toMatch(/\w\?$/);
      expect(project.chapters).toHaveLength(4);
      expect(new Set(project.chapters.map(({ stage }) => stage)).size).toBe(project.chapters.length);
      for (const [index, chapter] of project.chapters.entries()) {
        expect(chapter.stage.trim()).toBeTruthy();
        expect(chapter.owner.trim()).toBeTruthy();
        expect(chapter.check).toMatch(/\?$/);
        expect(chapter.title.trim()).toBeTruthy();
        expect(chapter.text.trim()).toBeTruthy();
        expect(chapter.record.trim()).toBeTruthy();
        expect(chapter.figures.length).toBeGreaterThan(2);
        if (chapter.decision) {
          expect(chapter.decision.figures.map(([label]) => label)).toEqual(chapter.figures.map(([label]) => label));
          expect(chapter.decision.figures).not.toEqual(chapter.figures);
        }
        if (index === project.chapters.length - 1) {
          expect(chapter.next).toBeUndefined();
        } else {
          expect(chapter.next).toMatch(/\?$/);
        }
      }
    });
  }

  it("offers one sample decision in every story", () => {
    for (const { chapters } of commercialSystems) {
      expect(chapters.filter(({ decision }) => decision)).toEqual([chapters[2]]);
      expect(chapters[2].status).not.toBe("Approved");
    }
  });

  it("adds up the sample amounts", () => {
    const pesos = (text: string) => Number(text.replace(/[₱,]/g, ""));
    const sums = ["Shipment budget", "Repair estimate", "Project budget"];
    const chapters = commercialSystems.flatMap(project => project.chapters);
    for (const name of sums) {
      const amounts = chapters.find(({ record }) => record === name)!.figures.map(([, value]) => pesos(value));
      expect(amounts.slice(0, -1).reduce((a, b) => a + b), name).toBe(amounts.at(-1));
    }
    for (const name of ["Cash release", "Expense reconciliation", "Statement of account", "Progress claim"]) {
      const [first, second, rest] = chapters.find(({ record }) => record === name)!.figures.map(([, value]) => pesos(value));
      expect(first - second, name).toBe(rest);
    }
  });

  it("links to all four demos and names their limits", () => {
    const projects = [...commercialSystems, educationalDemo];
    expect(projects.flatMap(({ demo }) => demo ?? [])).toEqual([
      { label: "Synthetic demo workspace", url: "https://pimascor.delegateops.business" },
      { label: "Shared demo, no password", url: "https://accustandard.delegateops.business/?view=inventory" },
      { label: "Shared demo, no password", url: "https://lemans.delegateops.business" },
      { label: "Educational storefront demo", url: "https://irondistrict.delegateops.business" },
    ]);
    for (const project of projects) expect(project.disclosure.trim()).toBeTruthy();
  });

  it("describes what visitors can try, including the project without a public demo", () => {
    expect([...commercialSystems, educationalDemo].map(project => project.demoAction)).toEqual([
      "Follow a sample shipment",
      "Find stock that expires soon",
      "Review a repair estimate",
      "Check a project budget",
      "Browse training gear",
    ]);
  });
});
