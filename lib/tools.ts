import type { Project } from "@/lib/projects";

/** Tools with a logo in /public/logos. `match` is checked against a case
    study's own platforms and stack, so new case studies get logos by themselves.
    Only list a tool in a case study if the finished project really runs on it. */
const tools = [
  { name: "HighLevel", logo: "highlevel.webp", match: /highlevel|\bghl\b/i },
  { name: "Claude", logo: "claude.svg", match: /claude/i },
  { name: "n8n", logo: "n8n.svg", match: /n8n/i },
  { name: "Apps Script", logo: "apps-script.svg", match: /apps script/i },
  { name: "Google Sheets", logo: "google-sheets.svg", match: /google sheets|gsheet/i },
  { name: "Google Drive", logo: "google-drive.svg", match: /google drive/i },
  { name: "Gmail", logo: "gmail.svg", match: /gmail/i },
  { name: "Cloudflare", logo: "cloudflare.svg", match: /cloudflare/i },
  { name: "Slack", logo: "slack.svg", match: /slack/i },
  { name: "Groq", logo: "groq.svg", match: /groq/i },
  { name: "Base44", logo: "base44.webp", match: /base44/i },
  { name: "GitHub", logo: "github.svg", match: /github/i },
  { name: "Python", logo: "python.svg", match: /python/i },
  { name: "FFmpeg", logo: "ffmpeg.svg", match: /ffmpeg/i },
];

export function getTools(project: Pick<Project, "platforms" | "stack">) {
  const used = [...project.platforms, ...project.stack].join(" | ");
  // Same order as the case study lists them, so the main tool comes first.
  return tools
    .filter((t) => t.match.test(used))
    .sort((a, b) => used.search(a.match) - used.search(b.match));
}
