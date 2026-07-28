/**
 * Renders a JSON-LD structured data script. Server component — the payload is
 * serialised at render time and injected into the document head/body.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // The data is generated server-side from trusted sources.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
