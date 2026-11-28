import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  CURRICULUM_MODULES,
  computeCourseProgress,
  findLessonByUrl,
  getAllLessons,
  resolveLessonStatus,
  type CurriculumLesson,
} from "../lib/learning/curriculum";

describe("curriculum structure", () => {
  it("contains all 12 modules in numbered order 01..12", () => {
    assert.equal(CURRICULUM_MODULES.length, 12);
    CURRICULUM_MODULES.forEach((mod, idx) => {
      const expectedNum = String(idx + 1).padStart(2, "0");
      assert.equal(mod.number, expectedNum);
      assert.ok(mod.folder.startsWith(`${expectedNum}-`));
      assert.ok(mod.lessons.length >= 4);
      assert.ok(mod.objectives.length > 0);
      assert.ok(mod.prerequisites.length > 0);
    });
  });

  it("has unique lesson IDs/slugs and every module index + complete 11-section lesson MDX exists on disk", () => {
    const lessons = getAllLessons();
    assert.equal(lessons.length, 48);
    const ids = new Set(lessons.map((l) => l.id));
    const slugs = new Set(lessons.map((l) => l.slug));
    assert.equal(ids.size, lessons.length);
    assert.equal(slugs.size, lessons.length);

    const docsRoot = path.resolve(process.cwd(), "content/docs");
    for (const mod of CURRICULUM_MODULES) {
      assert.ok(
        fs.existsSync(path.join(docsRoot, mod.folder, "meta.json")),
        `Missing meta.json for ${mod.folder}`
      );
      assert.ok(
        fs.existsSync(path.join(docsRoot, mod.folder, "index.mdx")),
        `Missing index.mdx for ${mod.folder}`
      );
    }

    for (const lesson of lessons) {
      const filePath = path.join(docsRoot, `${lesson.slug}.mdx`);
      assert.ok(fs.existsSync(filePath), `Missing lesson MDX for ${lesson.slug}`);
      const content = fs.readFileSync(filePath, "utf8");
      assert.ok(
        !content.includes("<LessonOutlineBanner"),
        `${lesson.slug} still contains Planned LessonOutlineBanner`
      );
      assert.ok(
        content.includes("<LessonProgress"),
        `${lesson.slug} is missing <LessonProgress>`
      );
      assert.ok(
        content.includes("<InteractiveQuiz"),
        `${lesson.slug} is missing <InteractiveQuiz>`
      );
      assert.ok(
        content.includes("## 11."),
        `${lesson.slug} is missing Section 11 Summary`
      );
    }
  });

  it("marks all 48 lessons Implemented and keeps Planned lessons from counting as Completed", () => {
    const lessons = getAllLessons();
    const implemented = lessons.filter((l) => l.status === "Implemented");
    assert.equal(implemented.length, 48);

    const syntheticPlanned: CurriculumLesson = {
      id: "synthetic/planned-lesson",
      slug: "synthetic/planned-lesson",
      title: "Synthetic Planned",
      khmerTitle: "Synthetic",
      status: "Planned",
      estimatedMinutes: 30,
      objectives: ["Test"],
      prerequisites: ["Test"],
      keyConcepts: ["Test"],
    };

    const completedSet = new Set([implemented[0].id, syntheticPlanned.id]);
    assert.equal(resolveLessonStatus(implemented[0], completedSet), "Completed");
    assert.equal(resolveLessonStatus(syntheticPlanned, completedSet), "Planned");

    const summary = computeCourseProgress(completedSet);
    assert.equal(summary.totalModules, 12);
    assert.equal(summary.implementedLessons, 48);
    assert.equal(summary.plannedLessons, 0);
    assert.equal(summary.userCompletedLessons, 1);
  });

  it("resolves lessons cleanly from sidebar URLs", () => {
    const found = findLessonByUrl("/docs/07-advanced-rag/query-rewriting-and-hyde");
    assert.ok(found);
    assert.equal(found.status, "Implemented");
    assert.equal(findLessonByUrl("/docs/non-existent/page"), undefined);
  });
});
