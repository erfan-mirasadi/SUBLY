export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps product text from ever closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
