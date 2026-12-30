import { describe, expect, it } from "vitest";
import { commercialSystems, educationalDemo } from "../src/data/ledger-content";

describe("Field notes", () => {
  it("keeps existing project links and the classroom project separate", () => {
    expect(commercialSystems.map(({ id }) => id)).toEqual([
      "pimascor", "accustandard", "le-mans", "padang",
    ]);
    expect(educationalDemo.id).toBe("iron-district");
  });

  for (const project of commercialSystems) {
    it(`gives ${project.name} a complete reading path`, () => {
      expect(project.question).toMatch(/\?$/);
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

  it("only links to the two published demos and names their limits", () => {
    const projects = [...commercialSystems, educationalDemo];
    expect(projects.flatMap(({ demo }) => demo ?? [])).toEqual([
      { label: "Synthetic demo workspace", url: "https://pimascor.delegateops.business" },
      { label: "Educational storefront demo", url: "https://irondistrict.delegateops.business" },
    ]);
    for (const project of projects) expect(project.disclosure.trim()).toBeTruthy();
  });
});
