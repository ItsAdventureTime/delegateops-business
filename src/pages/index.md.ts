import type { APIRoute } from "astro";
import { commercialSystems, educationalDemo } from "../data/ledger-content";
import { frontMatter, projectText } from "../lib/project-markdown";
import {
  about, backgroundUrl, inquiry, linkedInUrl, maintenanceIntro, opening, phases,
  practices, processIntro, projectIntro, services, site as info,
} from "../data/site-content";

export const GET: APIRoute = ({ site }) => {
  const home = new URL("/", site ?? "https://delegateops.business").toString();
  const markdown = [
    frontMatter(info.title, info.description, home, info.updated),
    "# Delegate Ops",
    "Juan Karlo de Guzman builds custom websites and web apps for businesses worldwide.",
    `${opening.headline} ${opening.text}`,
    `[Interactive website](${home}) · [Individual projects in Markdown](${home}llms.txt)`,
    "## Commercial projects",
    ...projectIntro,
    ...commercialSystems.map(project => projectText(project, home)),
    "## Classroom project",
    projectText(educationalDemo, home),
    "## How I can help",
    services.map(([title, text]) => `- **${title}** ${text}`).join("\n"),
    "## Who runs the system?",
    ...processIntro,
    "### How a project works",
    phases.map((phase, index) => `${index + 1}. ${phase}`).join("\n"),
    "### How I maintain the system",
    maintenanceIntro,
    practices.map(([title, text]) => `- **${title}** ${text}`).join("\n"),
    "## About Delegate Ops",
    ...about,
    `[My engineering background](${backgroundUrl})`,
    "## What’s slowing you down?",
    ...inquiry,
    `[Connect on LinkedIn](${linkedInUrl})`,
    `For email, open [Tell me about your project](${home}#inquire) and choose **Show email address**. Cloudflare Turnstile checks for bots before the address appears.`,
  ].join("\n\n") + "\n";
  return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
