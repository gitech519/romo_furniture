type JsonLdProps = {
  data: unknown;
};

/**
 * Renders sanitized JSON-LD structured data.
 * Safe for Server Components (no "use client").
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
