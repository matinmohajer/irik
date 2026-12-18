/**
 * Renders a Schema.org JSON-LD script block safely.
 * Escapes `<` as `\u003c` per Next.js's official JSON-LD guide to prevent
 * closing-tag injection if CMS text ever contains `</script>`.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
