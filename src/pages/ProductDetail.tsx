import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Download, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { getProduct, COMPANY } from "@/lib/site-data";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { slug = "" } = useParams<{ slug: string }>();
  const found = getProduct(slug);
  if (!found) return <NotFound />;
  const { product, category } = found;
  const related = category.products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: "Vidyut" },
    manufacturer: { "@type": "Organization", name: "Vidyut Industrial Corporation" },
  };

  return (
    <>
      <Seo
        title={`${product.name} — Vidyut Industrial Corporation`}
        description={product.shortDescription}
        path={`/products/${slug}`}
        image={product.image}
        jsonLd={jsonLd}
      />
      <PageHeader
        eyebrow={category.name}
        title={product.name}
        description={product.shortDescription}
        crumbs={[
          { label: "Categories", to: "/categories" },
          { label: category.name, to: `/categories/${category.slug}` },
          { label: product.name },
        ]}
        bgImage={product.image || category.image}
      />

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="sticky top-28 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-border aspect-square bg-surface">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
              </div>
             
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">{category.name}</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">{product.name}</h2>
            <div className="mt-4 inline-flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary">{product.price}</span>
              <span className="text-sm text-muted-foreground">· Contact for volume pricing</span>
            </div>
            <p className="mt-6 text-ink-soft leading-relaxed">{product.longDescription}</p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {/* <Link to="/enquiry" className="btn-primary">Enquiry Now</Link> */}
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="btn-outline">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              {/* <button onClick={() => window.print()} className="btn-outline">
                <Download className="h-4 w-4" /> Brochure
              </button> */}
            </div>

            <div className="mt-10">
              <h3 className="font-display font-bold text-lg">Key Features</h3>
              <ul className="mt-4 space-y-2.5">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-ink-soft">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="font-display font-bold text-lg">Applications</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.applications.map((a) => (
                  <span key={a} className="px-3 py-1.5 rounded-full bg-surface border border-border text-sm text-ink-soft">
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-display font-bold text-lg">Advantages</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {product.advantages.map((a) => (
                  <li key={a} className="flex gap-2 items-start text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-ink-soft">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-x max-w-4xl">
          <span className="eyebrow">Technical Specifications</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">Full data sheet</h2>
          <div className="mt-10 rounded-2xl overflow-hidden border border-border bg-white">
            <table className="w-full">
              <tbody>
                {Object.entries(product.specifications).map(([k, v], i) => (
                  <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-surface"}>
                    <td className="px-6 py-4 font-semibold text-ink w-1/3 border-b border-border">{k}</td>
                    <td className="px-6 py-4 text-ink-soft border-b border-border">{String(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-muted-foreground italic">
            Custom sizes and specifications available according to customer requirements.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y bg-white">
          <div className="container-x">
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <span className="eyebrow">Related Products</span>
                <h2 className="mt-3 text-3xl md:text-4xl font-bold">More from {category.name}</h2>
              </div>
              <Link to={`/categories/${category.slug}`} className="text-sm font-semibold text-primary flex items-center gap-2 hover:gap-3 transition-all">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/products/${p.slug}`}
                  className="group block bg-white rounded-xl overflow-hidden border border-border card-hover h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" decoding="async" />
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-sm sm:text-lg font-bold text-ink line-clamp-2">{p.name}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-ink-soft line-clamp-2 hidden sm:block">{p.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
