import { describe, expect, it } from "vitest";
import { commercialSystems, educationalDemo } from "../src/data/ledger-content";

describe("Field notes", () => {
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
        if (index === project.chapters.length - 1) {
          expect(chapter.next).toBeUndefined();
        } else {
          expect(chapter.next).toMatch(/\?$/);
        }
      }
    });
  }

  it("links to both demos and names their limits", () => {
    const projects = [...commercialSystems, educationalDemo];
    expect(projects.flatMap(({ demo }) => demo ?? [])).toEqual([
      { label: "Synthetic demo workspace", url: "https://pimascor.delegateops.business" },
      { label: "Educational storefront demo", url: "https://irondistrict.delegateops.business" },
    ]);
    for (const project of projects) expect(project.disclosure.trim()).toBeTruthy();
  });

  it("describes what visitors can try, including projects without a public demo yet", () => {
    expect([...commercialSystems, educationalDemo].map(project => project.demoAction)).toEqual([
      "Follow a sample shipment",
      "Trace a delivery by lot number",
      "Review a repair estimate",
      "Check a project budget",
      "Browse training gear",
    ]);
  });
});
