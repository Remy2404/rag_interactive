import { resolveDocsRedirect } from "@/lib/learning/redirects";
import { source } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/docs/page";
import { createRelativeLink } from "fumadocs-ui/mdx";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

interface DocsRouteProps {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page(props: DocsRouteProps) {
  const params = await props.params;
  const redirectTarget = resolveDocsRedirect(params.slug);
  if (redirectTarget) {
    redirect(redirectTarget);
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: DocsRouteProps
): Promise<Metadata> {
  const params = await props.params;
  const redirectTarget = resolveDocsRedirect(params.slug);
  if (redirectTarget) {
    return {
      title: "Redirecting — RAG Academy",
    };
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
