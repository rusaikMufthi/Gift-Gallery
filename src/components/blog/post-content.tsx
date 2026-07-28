import * as React from "react";

/**
 * Minimal, safe renderer for the seed blog content (headings + paragraphs).
 * In production, blog content would come from a headless CMS (e.g. Sanity)
 * and be rendered with a portable-text / MDX renderer.
 */
export function PostContent({ content }: { content: string }) {
  const blocks = content.trim().split(/\n{2,}/);

  return (
    <div className="prose-gg space-y-5 text-base leading-relaxed text-muted-foreground">
      {blocks.map((block, i) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="pt-2 text-2xl font-bold tracking-tight text-foreground"
            >
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }
        return <p key={i}>{trimmed}</p>;
      })}
    </div>
  );
}
