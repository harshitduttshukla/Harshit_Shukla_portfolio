type JsonLdProps = { data: Record<string, unknown>[] };

export function JsonLd({ data }: JsonLdProps) {
  return (
    <>
      {data.map((item, index) => {
        const json = JSON.stringify({ "@context": "https://schema.org", ...item }).replace(/</g, "\\u003c");
        const key = String(item["@id"] ?? item["@type"] ?? index);
        return <script key={key} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
      })}
    </>
  );
}
