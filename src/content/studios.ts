import { person } from "@/content/site";

export const studios = {
  name: "DK Swami Studios",
  label: "Building a story-first video production workspace",
  headline: "Turn raw footage into a compelling story.",
  description: "We’re building DK Swami Studios to help creators find the moments that matter, shape an editable long-form story, and develop shorter cuts from a master they approve.",
  concept: "Design concept — not product UI",
  contact: person.profiles.linkedin,
  stages: [
    ["Ingest", "Bring clips and takes into one project."],
    ["Understand", "Find moments by transcript and source time."],
    ["Structure", "Arrange source-linked sections into a story."],
    ["Revise", "Change a section without reopening the whole cut."],
    ["Export", "Review the master before exporting media and captions."],
  ],
  clips: [
    { id: "A01", name: "Arrival", duration: "02:14", kind: "Establishing", tone: "dusk" },
    { id: "A02", name: "The first full edit", duration: "04:38", kind: "Dialogue", tone: "desk" },
    { id: "A03", name: "What I kept", duration: "01:51", kind: "Reflection", tone: "window" },
  ],
  sections: [
    { id: "01", name: "Set the scene", cut: "00:00–00:28", clip: "A01", source: "00:09–00:37" },
    { id: "02", name: "The turning point", cut: "00:28–01:15", clip: "A02", source: "01:18–02:05" },
    { id: "03", name: "What stayed with me", cut: "01:15–01:42", clip: "A03", source: "00:31–00:58" },
  ],
} as const;
