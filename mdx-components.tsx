import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Callout } from "fumadocs-ui/components/callout";
import { Card, Cards } from "fumadocs-ui/components/card";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

import { AnimatedExplainer } from "@/components/learning/AnimatedExplainer";
import { ChunkingPlayground } from "@/components/learning/ChunkingPlayground";
import { CosineSimilarityLab } from "@/components/learning/CosineSimilarityLab";
import { CurriculumRoadmap } from "@/components/learning/CurriculumRoadmap";
import { DatabaseERDiagram } from "@/components/learning/DatabaseERDiagram";
import { EmbeddingPlot } from "@/components/learning/EmbeddingPlot";
import { InteractiveQuiz } from "@/components/learning/InteractiveQuiz";
import { LessonOutlineBanner } from "@/components/learning/LessonOutlineBanner";
import { LessonProgress } from "@/components/learning/LessonProgress";
import { ProjectTreeExplorer } from "@/components/learning/ProjectTreeExplorer";
import { RAGPipelineExplorer } from "@/components/learning/RAGPipelineExplorer";
import { StepDiagram } from "@/components/learning/StepDiagram";
import { SystemArchitectureDiagram } from "@/components/learning/SystemArchitectureDiagram";
import { TokenizationPlayground } from "@/components/learning/TokenizationPlayground";
import { VectorPlayground } from "@/components/learning/VectorPlayground";
import { VectorSearchPlayground } from "@/components/learning/VectorSearchPlayground";

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Callout,
    Card,
    Cards,
    Step,
    Steps,
    Tab,
    Tabs,
    AnimatedExplainer,
    ChunkingPlayground,
    CosineSimilarityLab,
    CurriculumRoadmap,
    DatabaseERDiagram,
    EmbeddingPlot,
    InteractiveQuiz,
    LessonOutlineBanner,
    LessonProgress,
    ProjectTreeExplorer,
    RAGPipelineExplorer,
    StepDiagram,
    SystemArchitectureDiagram,
    TokenizationPlayground,
    VectorPlayground,
    VectorSearchPlayground,
    ...components,
  };
}
