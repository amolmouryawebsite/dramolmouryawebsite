import { Helmet } from "react-helmet-async";

const DOMAIN = "https://dramolmourya.com";
const DEFAULT_IMAGE = `${DOMAIN}/images/Rgc-Champions-Launchpad-Banner-1024x1024.png`;

export default function SEO({
  title,
  description,
  canonical = "/",
  ogType = "website",
  ogImage = DEFAULT_IMAGE,
  noindex = false,
  schema = null,
}) {
  const canonicalUrl = canonical.startsWith("http")
    ? canonical
    : `${DOMAIN}${canonical.startsWith("/") ? canonical : `/${canonical}`}`;

  const imageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${DOMAIN}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`;

  let jsonLdContent = null;
  if (schema) {
    if (Array.isArray(schema)) {
      jsonLdContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": schema,
      });
    } else {
      jsonLdContent = JSON.stringify(
        schema["@context"] ? schema : { "@context": "https://schema.org", ...schema }
      );
    }
  }

  return (
    <Helmet>
      {/* Standard metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />

      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <>
          <link rel="canonical" href={canonicalUrl} />

          {/* Open Graph */}
          <meta property="og:type" content={ogType} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:image" content={imageUrl} />
          <meta property="og:site_name" content="Dr. Amol Mourya" />

          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={imageUrl} />
        </>
      )}

      {/* JSON-LD Structured Data */}
      {jsonLdContent && (
        <script type="application/ld+json">{jsonLdContent}</script>
      )}
    </Helmet>
  );
}
