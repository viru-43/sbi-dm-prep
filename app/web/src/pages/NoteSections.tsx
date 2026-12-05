import type { NoteSection } from "../api.ts";
import { slugify } from "../markdown/labels.ts";
import { InlineMarkdown, Markdown } from "../markdown/Markdown.tsx";

/** Renders note sections with their own headings at the given level. */
export function NoteSections({ sections, level = 2 }: { sections: readonly NoteSection[]; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <>
      {sections.map((section) => (
        <section key={section.headingLine} className="note-section" aria-labelledby={`s-${section.headingLine}`}>
          <Heading id={`s-${section.headingLine}`} data-slug={slugify(section.title)}>
            <InlineMarkdown>{section.title}</InlineMarkdown>
          </Heading>
          <Markdown>{section.bodyMarkdown}</Markdown>
        </section>
      ))}
    </>
  );
}
