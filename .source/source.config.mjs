// source.config.ts
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
var docs = defineDocs({
  dir: "content/docs"
});
var source_config_default = defineConfig({
  mdxOptions: {
    remarkPlugins: (plugins) => [remarkMath, ...plugins],
    rehypePlugins: (plugins) => [rehypeKatex, ...plugins]
  }
});
export {
  source_config_default as default,
  docs
};
