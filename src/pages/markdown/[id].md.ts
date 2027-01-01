import type { APIContext, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { commercialSystems, educationalDemo } from "../../data/ledger-content";
import { projectText } from "../../lib/project-markdown";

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
    projectText(project, home, 1),
    `[Full site in Markdown](${home}index.md) · [Contact Delegate Ops](${home}#inquire)`,
  ].join("\n\n") + "\n";
  return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
