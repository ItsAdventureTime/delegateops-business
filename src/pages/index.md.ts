import type { APIRoute } from "astro";
import { commercialSystems, educationalDemo, type Project } from "../data/ledger-content";
import {
  about, backgroundUrl, inquiry, maintenanceIntro, phases,
  practices, processIntro, projectIntro, services,
} from "../data/site-content";

export const GET: APIRoute = ({ site }) => {
  const home = new URL("/", site ?? "https://delegateops.business").toString();
  function projectText(project: Project | typeof educationalDemo) {
    const chapters = "chapters" in project ? project.chapters.map((chapter, index) => [
      `#### [${chapter.stage} · ${chapter.title}](${home}#story-${project.id}-${index + 1})`,
      chapter.text,
      `**Example record** · ${chapter.record} · ${chapter.status} · ${chapter.owner}`,
      chapter.check,
    ].join("\n\n")) : [];
    return [
      `### [${project.name}](${home}#work-${project.id})`,
      ...("question" in project ? [project.question.join(" ")] : []),
      project.summary,
      ...project.story,
      "#### What I built",
      project.features.map(feature => `- ${feature}`).join("\n"),
      "#### Tools I used",
      project.stack.join(", "),
      `**${project.demo?.label ?? "Project scope"}** ${project.disclosure}`,
      ...(project.demo ? [`[${project.demoAction}](${project.demo.url})`] : []),
      ...chapters,
    ].join("\n\n");
  }
  const markdown = [
    "# Delegate Ops",
    "Juan Karlo de Guzman builds websites and web apps for businesses.",
    `[Homepage](${home})`,
    "## Commercial projects",
    ...projectIntro,
    ...commercialSystems.map(projectText),
    "## Classroom project",
    projectText(educationalDemo),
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
    "Open the contact section and choose **Show email address**. Cloudflare Turnstile checks for bots before the address appears.",
    `[Tell me about your project](${home}#inquire)`,
  ].join("\n\n") + "\n";
  return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
