<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# RAG Academy — Project Engineering Guide

## Architecture & Stack

- **Framework**: Next.js 16 (App Router) + strict TypeScript + Fumadocs (`fumadocs-core`, `fumadocs-ui`, `fumadocs-mdx`).
- **Content**: MDX lessons under `content/docs/`, compiled via `source.config.ts` with `remark-math` + `rehype-katex`.
- **Interactive UI**: Client components under `components/learning/`, registered in `mdx-components.tsx`.
- **Pure Domain / Math Layer**: `lib/learning/` (`vector-math.ts`, `rag-simulations.ts`, `progress.ts`, `curriculum.ts`) — pure, deterministic, UI-free, and tested in `tests/`.
- **Visual Libraries**: `motion/react` + inline SVG for step animations; `mafs` for interactive 2D Cartesian math plots; `lucide-react` for minimal icons.
- **No Backend/DB/Auth/Online Python**: MVP is a static-first frontend interactive textbook with `localStorage` for optional lesson completion & quiz scores.

## Reusable Component Registry (`components/learning/`)

Import these directly in MDX lessons (registered globally in `mdx-components.tsx`):

| Component | Purpose | Key Props / Notes |
|---|---|---|
| `AnimatedExplainer` | Step-by-step animated text/formula/bar explanation | `title`, `objective`, `steps[]`, `origin?`, `intervalMs?` |
| `StepDiagram` | Interactive SVG node-and-edge flow diagram | `title`, `objective`, `nodes[]`, `edges[]`, `steps[]`, `origin?` |
| `EmbeddingPlot` | Interactive 2D semantic cluster scatter plot | `title?`, `objective?`, `points?` (labeled simulated projection) |
| `VectorPlayground` | Mafs 2D vector manipulation (drag, projection, unit circle, sum) | `title?`, `objective?`, `initialA?`, `initialB?` |
| `CosineSimilarityLab` | Mafs angle/unit-vector lab comparing Cosine vs Euclidean | Built-in presets + live numeric/drag inputs |
| `TokenizationPlayground` | Toy subword/word/char tokenizer for Khmer + English | Interactive text input + sample presets |
| `ChunkingPlayground` | Interactive chunk size & overlap simulator (`fixed` / `sentence`) | Interactive sliders + chunk cards |
| `VectorSearchPlayground` | Toy 3D corpus ranking comparator (`cosine` / `dot` / `euclidean`) | Query presets + metric toggle + `topK` |
| `RAGPipelineExplorer` | 5-stage RAG trace with Healthy vs Failure Mode toggle | Step controls + payload inspector |
| `InteractiveQuiz` | MCQ knowledge check with explanations & `localStorage` score save | `lessonId`, `title?`, `questions[]` |
| `LessonProgress` | Persistent lesson completion toggle | `lessonId`, `lessonTitle` |
| `CurriculumRoadmap` | All 12 modules with progress summary, filters, and lesson statuses | Uses `CURRICULUM_MODULES` + `localStorage` |
| `CurriculumSidebarItem` | Custom Fumadocs sidebar item showing `Completed`/`Implemented`/`Planned` | Registered in `app/docs/layout.tsx` |
| `LessonOutlineBanner` | Metadata banner for `Planned` / `In Progress` lesson outlines | `moduleLabel`, `status?`, `estimatedMinutes`, `prerequisites` |
| `SystemArchitectureDiagram` | Interactive layered SVG+Motion Enterprise FAQ RAG architecture diagram | Flow filters (`overview`/`query`/`ingestion`) + node inspector |
| `DatabaseERDiagram` | Interactive 12-table PostgreSQL + pgvector ER diagram | Clickable tables showing columns, relations & versioning notes |
| `ProjectTreeExplorer` | Expandable `enterprise-faq-rag/` monorepo directory explorer | Expand/Collapse All + layer responsibility inspector |

## Curriculum Structure (`content/docs/`)

- 12 modules (`01-ai-fundamentals` through `12-advanced-ai-specialization`), each with `meta.json`, `index.mdx`, and lesson `.mdx` files.
- Single source of truth for module/lesson metadata & completion rules lives in `lib/learning/curriculum.ts`. Only validated lessons may set `status: "Implemented"`.

## Design & Accessibility Guidelines

- Minimal editorial textbook aesthetic using Fumadocs neutral surface tokens and `--rag-*` CSS variables in `app/globals.css`.
- Typography: `Inter` (Latin), `Noto Sans Khmer` (Khmer), `JetBrains Mono` (code & numbers). Preserve `line-height >= 1.75` for Khmer diacritic clarity.
- Every animation/diagram must support manual Previous/Next/Replay controls, Play/Pause/Speed where animated, keyboard focus, `useReducedMotion()`, and a clear `SimulationBadge` distinguishing `EXACT CALCULATION` from `SIMULATED TOY DATA` / `SIMULATED 2D PROJECTION`.

## Lesson Authoring Rules

1. Every lesson follows the 11-section sequence:
   1. Learning objectives
   2. Problem and real-world analogy
   3. Theory
   4. Step-by-step visual explanation
   5. Interactive animation or playground
   6. Mathematical explanation
   7. Runnable Python example (also mirrored in `examples/`)
   8. Library implementation
   9. Hands-on exercise (with collapsible `<Accordions>` solution)
   10. Quiz and interview questions
   11. Summary
2. Write conceptual explanations in clear Khmer and keep technical terminology & source code in English.
3. Add new lessons incrementally inside `content/docs/<module>/<slug>.mdx` and update the module's `meta.json` and `content/docs/index.mdx` roadmap — never regenerate unrelated pages or components.

## Verification Commands

- `pnpm test` — runs unit tests in `tests/*.test.ts` (`vector-math`, `rag-simulations`).
- `pnpm typecheck` — runs `tsc --noEmit`.
- `pnpm lint` — runs ESLint.
- `pnpm build` — runs Next.js + Fumadocs MDX production build.
- `python examples/embeddings_cosine_similarity.py` — verifies the Lesson 1 pure-Python script (when Python is installed).
