import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { CATEGORIES } from "@/lib/site-data";
import heroCategories from "@/assets/hero-categories.png";

export default function CategoriesIndex() {
  return (
    <>
      <Seo
        title="Product Categories — Vidyut Industrial Corporation"
        description="Explore Vidyut's complete range of electrical product categories: earthing equipment, insulators, cable accessories, cables, overhead line hardware, U-clamps and earthing accessories."
        path="/categories"
      />
      <PageHeader
        eyebrow="Our Range"
        title="A Wide Range of Industrial Products."
        description="Every category is stocked, tested and ready to despatch. Click through to see products, specifications and applications."
        crumbs={[{ label: "Categories" }]}
        bgImage={heroCategories}
      />

      <section className="section-y bg-surface">
        <div className="container-x">
          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            {CATEGORIES.map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 0.05}>
                <Link
                  to={`/categories/${cat.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-border card-hover h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                    <img src={cat.image} alt={cat.name} className="h-full w-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" loading="lazy" decoding="async" />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur text-[0.65rem] font-semibold tracking-widest uppercase text-primary">
                      {cat.products.length} Products
                    </div>
                  </div>
                  <div className="p-5 sm:p-8">
                    <h2 className="text-xl sm:text-2xl font-bold text-ink">{cat.name}</h2>
                    <p className="mt-2 sm:mt-3 text-sm sm:text-base text-ink-soft leading-relaxed line-clamp-3">{cat.short}</p>
                    <span className="mt-4 sm:mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                      View Category <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
