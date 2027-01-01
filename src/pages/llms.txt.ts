import type { APIRoute } from "astro";
import { commercialSystems, educationalDemo } from "../data/ledger-content";

export const GET: APIRoute = ({ site }) => {
  const home = new URL("/", site ?? "https://delegateops.business").toString();
  const text = [
    "# Delegate Ops",
    "> Delegate Ops builds custom websites and web apps for businesses worldwide.",
    "## Read the site",
    `- [Full site in Markdown](${home}index.md) covers all 16 steps, sample records, demo limits and contact instructions.`,
    `- [Interactive website](${home}) shows how each record changes as the team works.`,
    "## Individual projects in Markdown",
    ...[...commercialSystems, educationalDemo].map(project =>
      `- [${project.name}](${home}markdown/${project.id}.md) — ${project.summary}`,
    ),
    "## Explore workflows",
    ...commercialSystems.map(project => `- [${project.name}](${home}#case-${project.id})`),
    "## Work with Delegate Ops",
    `- [Commercial projects and classroom demo](${home}#work)`,
    `- [Services](${home}#capabilities)`,
    `- [Project process](${home}#method)`,
    `- [About](${home}#practice)`,
    `- [Contact Delegate Ops](${home}#inquire) by email or LinkedIn.`,
  ].join("\n\n") + "\n";
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
