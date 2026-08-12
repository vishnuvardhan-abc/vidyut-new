import { Helmet } from "react-helmet-async";

type Meta = {
  title: string;
  description?: string;
  image?: string;
  path?: string;
  jsonLd?: object;
  noindex?: boolean;
};

export function Seo({ title, description, image, path, jsonLd, noindex }: Meta) {
  const url = path ?? (typeof window !== "undefined" ? window.location.pathname : "");
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      {url && <meta property="og:url" content={url} />}
      {image && <meta property="og:image" content={image} />}
      {image && <meta name="twitter:image" content={image} />}
      {url && <link rel="canonical" href={url} />}
      {noindex && <meta name="robots" content="noindex" />}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
