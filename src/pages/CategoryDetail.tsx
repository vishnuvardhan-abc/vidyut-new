import { Link, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { getCategory } from "@/lib/site-data";
import NotFound from "./NotFound";

export default function CategoryDetail() {
  const { slug = "" } = useParams<{ slug: string }>();
  const category = getCategory(slug);
  if (!category) return <NotFound />;

  return (
    <>
      <Seo
        title={`${category.name} — Vidyut Industrial Corporation`}
        description={category.short}
        path={`/categories/${slug}`}
        image={category.image}
      />
      <PageHeader
        eyebrow="Category"
        title={category.name}
        description={category.short}
        crumbs={[
          { label: "Categories", to: "/categories" },
          { label: category.name },
        ]}
        bgImage={category.image}
      />

      {/* <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <img src={category.gallery[0]} alt={category.name} className="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Overview</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">Engineered for the field.</h2>
            <p className="mt-6 text-ink-soft leading-relaxed">{category.overview}</p>
          </Reveal>
        </div>
      </section> */}

      

      {/* <section className="py-16 bg-white">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            {category.gallery.map((g, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="overflow-hidden rounded-xl aspect-[16/10]">
                  <img src={g} alt={`${category.name} gallery ${i + 1}`} className="h-full w-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      <section className="section-y bg-surface">
        <div className="container-x">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <span className="eyebrow">Products in this category</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold">Available variants</h2>
            </div>
            <div className="text-sm text-muted-foreground">{category.products.length} products</div>
          </div>
          <div className="mt-10 grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3">
            {category.products.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  to={`/products/${p.slug}`}
                  className="group block bg-white rounded-xl overflow-hidden border border-border card-hover h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" decoding="async" />
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-sm sm:text-lg font-bold text-ink line-clamp-2">{p.name}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-ink-soft line-clamp-2 hidden sm:block">{p.shortDescription}</p>
                    <div className="mt-3 sm:mt-5 flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-ink">{p.price}</span>
                      <span className="text-[10px] sm:text-xs font-semibold text-primary">View →</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

<section className="section-y bg-surface">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl bg-white p-8 border border-border">
              <span className="eyebrow">Applications</span>
              <h3 className="mt-3 text-2xl font-bold">Where it's used</h3>
              <ul className="mt-6 space-y-3">
                {category.applications.map((a) => (
                  <li key={a} className="flex gap-3 items-start">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-ink-soft">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl bg-ink text-white p-8">
              <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">Advantages</span>
              <h3 className="mt-3 text-2xl font-bold text-white">Why customers pick Vidyut</h3>
              <ul className="mt-6 space-y-3">
                {category.advantages.map((a) => (
                  <li key={a} className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-white/85">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
