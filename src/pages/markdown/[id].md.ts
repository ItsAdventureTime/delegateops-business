import type { APIContext, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { commercialSystems, educationalDemo } from "../../data/ledger-content";
import { frontMatter, projectText } from "../../lib/project-markdown";
import { site as info } from "../../data/site-content";

export const getStaticPaths = (() =>
  [...commercialSystems, educationalDemo].map(project => ({
    params: { id: project.id },
    props: { project },
  }))) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export function GET({ props, site }: APIContext<Props>) {
  const home = new URL("/", site ?? "https://delegateops.business").toString();
  const { project } = props;
  const markdown = [
    "page" in project
      ? frontMatter(project.page.heading, project.page.description, `${home}projects/${project.id}/`, info.updated)
      : frontMatter(project.name, project.summary, home, info.updated),
    projectText(project, home, 1),
    `[Full site in Markdown](${home}index.md) · [Contact Delegate Ops](${home}#inquire)`,
  ].join("\n\n") + "\n";
  return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
