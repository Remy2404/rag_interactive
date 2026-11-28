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
import { EmbeddingPlot } from "@/components/learning/EmbeddingPlot";
import { InteractiveQuiz } from "@/components/learning/InteractiveQuiz";
import { LessonOutlineBanner } from "@/components/learning/LessonOutlineBanner";
import { LessonProgress } from "@/components/learning/LessonProgress";
import { RAGPipelineExplorer } from "@/components/learning/RAGPipelineExplorer";
import { StepDiagram } from "@/components/learning/StepDiagram";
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
    EmbeddingPlot,
    InteractiveQuiz,
    LessonOutlineBanner,
    LessonProgress,
    RAGPipelineExplorer,
    StepDiagram,
    TokenizationPlayground,
    VectorPlayground,
    VectorSearchPlayground,
    ...components,
  };
}
