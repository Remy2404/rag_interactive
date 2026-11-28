import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import {
  APPENDIX_MODULES,
  CURRICULUM_MODULES,
  computeCourseProgress,
  findLessonByUrl,
  getAllLessons,
  getAllModules,
  resolveLessonStatus,
  type CurriculumLesson,
} from "../lib/learning/curriculum";
import { LEGACY_DOCS_REDIRECTS, resolveDocsRedirect } from "../lib/learning/redirects";

function walkMdxFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMdxFiles(full));
    else if (entry.name.endsWith(".mdx")) out.push(full);
  }
  return out;
}

describe("RAG Academy v2.0 curriculum structure", () => {
  it("contains all 15 core modules (01..15) plus Appendices", () => {
    assert.equal(CURRICULUM_MODULES.length, 15);
    assert.equal(APPENDIX_MODULES.length, 1);
    assert.equal(getAllModules().length, 16);

    CURRICULUM_MODULES.forEach((mod, idx) => {
      const expectedNum = String(idx + 1).padStart(2, "0");
      assert.equal(mod.number, expectedNum);
      assert.ok(mod.folder.startsWith(`${expectedNum}-`));
      assert.ok(mod.lessons.length >= 3);
      assert.ok(mod.objectives.length > 0);
      assert.ok(mod.prerequisites.length > 0);
      assert.ok(mod.labFolder, `Missing labFolder for ${mod.folder}`);
      const labDir = path.resolve(process.cwd(), mod.labFolder);
      assert.ok(fs.existsSync(path.join(labDir, "README.md")), `Missing README.md in ${mod.labFolder}`);
      assert.ok(fs.existsSync(path.join(labDir, "pyproject.toml")), `Missing pyproject.toml in ${mod.labFolder}`);
    });
  });

  it("has unique lesson IDs/slugs and all 69 complete MDX lessons on disk", () => {
    const coreLessons = getAllLessons(false);
    const allLessons = getAllLessons(true);
    assert.equal(coreLessons.length, 63);
    assert.equal(allLessons.length, 69);

    const ids = new Set(allLessons.map((l) => l.id));
    const slugs = new Set(allLessons.map((l) => l.slug));
    assert.equal(ids.size, allLessons.length);
    assert.equal(slugs.size, allLessons.length);

    const docsRoot = path.resolve(process.cwd(), "content/docs");
    for (const mod of getAllModules()) {
      assert.ok(fs.existsSync(path.join(docsRoot, mod.folder, "meta.json")), `Missing meta.json for ${mod.folder}`);
      assert.ok(fs.existsSync(path.join(docsRoot, mod.folder, "index.mdx")), `Missing index.mdx for ${mod.folder}`);
    }

    for (const lesson of allLessons) {
      const filePath = path.join(docsRoot, `${lesson.slug}.mdx`);
      assert.ok(fs.existsSync(filePath), `Missing lesson MDX for ${lesson.slug}`);
      const content = fs.readFileSync(filePath, "utf8");
      assert.ok(!content.includes("<LessonOutlineBanner"), `${lesson.slug} still contains LessonOutlineBanner`);
      assert.ok(content.includes("<LessonProgress"), `${lesson.slug} is missing <LessonProgress>`);
      assert.ok(content.includes("<InteractiveQuiz"), `${lesson.slug} is missing <InteractiveQuiz>`);
      assert.ok(content.includes("សេចក្តីសង្ខេប"), `${lesson.slug} is missing Summary section`);
    }
  });

  it("marks all 63 core + 6 appendix lessons Implemented and tracks progress cleanly", () => {
    const allLessons = getAllLessons(true);
    assert.equal(allLessons.filter((l) => l.status === "Implemented").length, 69);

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

    const completedSet = new Set([allLessons[0].id, syntheticPlanned.id]);
    assert.equal(resolveLessonStatus(allLessons[0], completedSet), "Completed");
    assert.equal(resolveLessonStatus(syntheticPlanned, completedSet), "Planned");

    const summary = computeCourseProgress(completedSet);
    assert.equal(summary.totalModules, 15);
    assert.equal(summary.totalLessons, 63);
    assert.equal(summary.implementedLessons, 63);
    assert.equal(summary.plannedLessons, 0);
    assert.equal(summary.userCompletedLessons, 1);
  });

  it("resolves all legacy v1.0 URLs via redirects and has zero broken internal /docs/ links", () => {
    const docsRoot = path.resolve(process.cwd(), "content/docs");
    for (const [legacyPath, destination] of Object.entries(LEGACY_DOCS_REDIRECTS)) {
      const target = resolveDocsRedirect(legacyPath.split("/"));
      assert.equal(target, destination);
      const rel = destination.replace(/^\/docs\/?/, "");
      const asFile = path.join(docsRoot, `${rel}.mdx`);
      const asIndex = path.join(docsRoot, rel, "index.mdx");
      assert.ok(fs.existsSync(asFile) || fs.existsSync(asIndex), `Broken redirect target: ${destination}`);
    }

    const arch = findLessonByUrl("/docs/14-production-rag-engineering/end-to-end-rag-system-architecture");
    const legacyArch = findLessonByUrl("/docs/10-production-rag/end-to-end-rag-system-architecture");
    const blueprint = findLessonByUrl("/docs/15-enterprise-rag-capstone/enterprise-rag-project-structure");
    assert.ok(arch && legacyArch && blueprint);
    assert.equal(arch.id, legacyArch.id);

    // Check internal /docs/... links inside all MDX files
    for (const file of walkMdxFiles(docsRoot)) {
      const content = fs.readFileSync(file, "utf8");
      const matches = content.matchAll(/\((\/docs\/[^)#\s]+)\)/g);
      for (const m of matches) {
        const rel = m[1].replace(/^\/docs\/?/, "");
        const resolved = resolveDocsRedirect(rel.split("/").filter(Boolean)) ?? m[1];
        const targetRel = resolved.replace(/^\/docs\/?/, "");
        const exists =
          targetRel === ""
            ? fs.existsSync(path.join(docsRoot, "index.mdx"))
            : fs.existsSync(path.join(docsRoot, `${targetRel}.mdx`)) ||
              fs.existsSync(path.join(docsRoot, targetRel, "index.mdx"));
        assert.ok(exists, `Broken internal link ${m[1]} in ${path.relative(docsRoot, file)}`);
      }
    }
  });

  it("includes all 3 milestone portfolio projects", () => {
    const root = process.cwd();
    for (const proj of [
      "projects/01-document-intelligence-rag",
      "projects/02-enterprise-customer-faq-rag",
      "projects/03-agentic-rag-platform",
    ]) {
      assert.ok(fs.existsSync(path.join(root, proj, "README.md")), `Missing ${proj}/README.md`);
    }
  });
});
