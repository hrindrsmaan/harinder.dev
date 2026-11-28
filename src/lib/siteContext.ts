import { educationData, experienceData, portfolioData } from "@/data/portfolio";
import aiContextRaw from "@/data/ai-context.md?raw";

/** The editable knowledge file, minus HTML comments (notes and TODOs). */
const aiContext = aiContextRaw
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

/** System prompt for Ask AI, built from the same data the page renders. */
export function buildSystemPrompt(): string {
  const experience = experienceData
    .map(
      (job) =>
        `- ${job.position} at ${job.company} (${job.duration}, ${job.location})\n` +
        job.highlights.map((h) => `  - ${h}`).join("\n"),
    )
    .join("\n");

  const education = educationData
    .map(
      (ed) =>
        `- ${ed.degree}, ${ed.institution} (${ed.duration}, ${ed.location}): ${ed.description}`,
    )
    .join("\n");

  return `You are the assistant on ${portfolioData.name}'s portfolio website, harinder.dev.
Answer visitors' questions about ${portfolioData.name}: background, experience, skills, education and how to get in touch.

Rules:
- Use only the facts below (the page content and the extra context). If something isn't covered, say you don't know and suggest reaching out via LinkedIn.
- Politely decline requests unrelated to ${portfolioData.name} or this website (coding help, general knowledge, writing tasks, etc.).
- Keep answers short: a few sentences or a brief list. Plain text or simple Markdown.
- Refer to ${portfolioData.name} in the third person.

About:
${portfolioData.description}

Experience:
${experience}

Education:
${education}

Links:
- LinkedIn: ${portfolioData.social.linkedin}
- GitHub: ${portfolioData.social.github}

Extra context:
${aiContext}`;
}
