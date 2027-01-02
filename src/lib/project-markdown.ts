import { educationalDemo, type Project } from "../data/ledger-content";

type PortfolioProject = Project | typeof educationalDemo;

/** Facts about the file itself, in the form Cloudflare's converter uses. */
export function frontMatter(title: string, description: string, url: string, updated: string) {
  return ["---", ...Object.entries({ title, description, url }).map(([key, value]) => `${key}: ${JSON.stringify(value)}`), `updated: ${updated}`, "---"].join("\n");
}

export function projectText(project: PortfolioProject, home: string, level = 3) {
  const heading = "#".repeat(level);
  const subheading = "#".repeat(level + 1);
  const chapters = "chapters" in project ? project.chapters.map((chapter, index) => [
    `${subheading} [${chapter.stage} · ${chapter.title}](${home}#story-${project.id}-${index + 1})`,
    chapter.text,
    `**Example record** · ${chapter.record} · ${chapter.status} · ${chapter.owner}`,
    chapter.check,
    "Sample figures\n\n" + chapter.figures.map(([label, value]) => `- ${label}: ${value}`).join("\n"),
  ].join("\n\n")) : [];
  return [
    "page" in project
      ? `${heading} [${project.name}](${home}projects/${project.id}/)`
      : `${heading} [${project.name}](${home}#work-${project.id})`,
    ...(level === 1 ? [
      `Delegate Ops · ${"chapters" in project ? "Commercial project" : "Classroom project"} by Juan Karlo de Guzman`,
    ] : []),
    ...("question" in project ? [project.question.join(" ")] : []),
    project.summary,
    ...project.story,
    `${subheading} What I built`,
    project.features.map(feature => `- ${feature}`).join("\n"),
    `${subheading} Tools I used`,
    project.stack.join(", "),
    `**${project.demo?.label ?? "Project scope"}** ${project.disclosure}`,
    ...(project.demo ? [`[${project.demoAction}](${project.demo.url})`] : []),
    ...chapters,
  ].join("\n\n");
}
