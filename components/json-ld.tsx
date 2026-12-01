interface Props {
  data: Record<string, unknown>
}

// Escapes "<" so content can never close the script tag early.
const JsonLd = ({ data }: Props) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default JsonLd
