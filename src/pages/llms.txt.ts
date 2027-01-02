import type { APIRoute } from "astro";
import { commercialSystems, educationalDemo } from "../data/ledger-content";

// Headings and one list per section, as https://llmstxt.org/ describes.
export const GET: APIRoute = ({ site }) => {
  const home = new URL("/", site ?? "https://delegateops.business").toString();
  const text = [
    "# Delegate Ops",
    "> Juan Karlo de Guzman builds custom websites and web apps for businesses worldwide. Delegate Ops started in the Philippines in December 2024.",
    "The homepage and each commercial project page return Markdown when a request sends `Accept: text/markdown`. Amounts and records on the site are samples.",
    "## Read the site",
    [
      `- [Full site in Markdown](${home}index.md): All 16 steps, sample records, services, demo limits and contact instructions`,
      `- [Interactive website](${home}): Each record changes as the team works`,
      `- [Sitemap](${home}sitemap.xml): Every page with the date of its last change`,
    ].join("\n"),
    "## Projects",
    [...commercialSystems, educationalDemo].map(project =>
      `- [${project.name}](${home}markdown/${project.id}.md): ${project.summary}`,
    ).join("\n"),
    "## Project pages",
    commercialSystems.map(({ id, page }) => `- [${page.heading}](${home}projects/${id}/): ${page.description}`).join("\n"),
    "## Live demos",
    [...commercialSystems, educationalDemo].flatMap(({ demo, demoAction, disclosure }) => demo ? `- [${demoAction}](${demo.url}): ${demo.label}. ${disclosure}` : []).join("\n"),
    "## Work with Delegate Ops",
    [
      `- [Services](${home}#capabilities): What I can build or fix`,
      `- [Project process](${home}#method): Seven steps from the first call to handover`,
      `- [About](${home}#practice): Who does the work`,
      `- [Contact](${home}#inquire): Email after a bot check, or LinkedIn`,
    ].join("\n"),
    "## Optional",
    commercialSystems.map(({ id, name, question }) => `- [${name} story](${home}#case-${id}): ${question.join(" ")}`).join("\n"),
  ].join("\n\n") + "\n";
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
