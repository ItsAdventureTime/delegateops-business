/** The Markdown file that holds the same content as a page. */
export function markdownTwin(pathname: string) {
  if (pathname === "/") return "/index.md";
  const project = pathname.match(/^\/projects\/([a-z-]+)\/?$/);
  return project ? `/markdown/${project[1]}.md` : undefined;
}

/** True when a client names text/markdown and ranks it at least as high as HTML. Browsers never name it. */
export function prefersMarkdown(accept: string | null) {
  const weight = (type: string) => {
    const entry = (accept ?? "").toLowerCase().split(",").map(part => part.split(";").map(s => s.trim())).find(([name]) => name === type);
    if (!entry) return 0;
    const q = Number(entry.find(s => s.startsWith("q="))?.slice(2) ?? 1);
    return Number.isNaN(q) ? 1 : q;
  };
  const markdown = weight("text/markdown");
  return markdown > 0 && markdown >= weight("text/html");
}
