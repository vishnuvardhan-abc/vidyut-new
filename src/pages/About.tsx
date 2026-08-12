import { Link } from "react-router-dom";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { COMPANY } from "@/lib/site-data";
import infraImg from "@/assets/infra-warehouse.jpg";
import heroAbout from "@/assets/hero-about.png";

const TIMELINE = [
  { year: "1985", title: "Founded", body: "Established in Secunderabad as a sole proprietorship focused on earthing and grounding solutions." },
  { year: "1995", title: "Expanded Product Range", body: "Added electrical insulators, copper flat bars and cable jointing kits to the core portfolio." },
  { year: "2005", title: "Pan-India Distribution", body: "Built out distribution partnerships across 20+ cities and industrial hubs." },
  { year: "2015", title: "Infrastructure Upgrade", body: "Modernised warehousing, testing and inspection capabilities for higher throughput." },
  { year: "2025", title: "Digital Transformation", body: "Launched digital product catalogue and enquiry channels to serve customers faster." },
];

const VALUES = [
  { icon: Target, title: "Mission", body: "Deliver reliable, durable and cost-effective electrical solutions that keep India's infrastructure running." },
  { icon: Eye, title: "Vision", body: "Be the preferred manufacturing partner for earthing and electrical hardware across South Asia." },
  { icon: Heart, title: "Core Values", body: "Integrity in every transaction. Consistency in every product. Care for every customer." },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us — Vidyut Industrial Corporation"
        description="Founded in 1985 in Secunderabad, Vidyut Industrial Corporation manufactures a wide range of earthing equipments, insulators, cables and electrical products."
        path="/about"
      />
      <PageHeader
        eyebrow="About Vidyut"
        title="Three decades of engineering trust."
        description="A story of quality, consistency and long-term partnerships — built one order at a time since 1996."
        crumbs={[{ label: "About" }]}
        bgImage={heroAbout}
      />

      <section className="section-y bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <img src={infraImg} alt="Warehouse" className="rounded-2xl shadow-elegant w-full aspect-[4/5] object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">Trusted Electrical Trading Partner Since 1996.</h2>
            <div className="mt-6 space-y-4 text-ink-soft leading-relaxed">
              <p>
  Vidyut Industrial Corporation was established in the year 1996 as a sole proprietorship firm with its headquarters in Jeedimetla, Hyderabad. Over the years, we have built a strong reputation as a trusted trader and supplier of high-quality electrical transmission and distribution products across South India.
</p>

<p>
  We specialize in supplying a comprehensive range of LT & HT overhead line materials, electrical cables, cable accessories, transmission line products, earthing systems, electrical insulators, U-clamps, and other industrial electrical solutions sourced from reputed manufacturers.
</p>

<p>
  Under the leadership of Mr. {COMPANY.director} (Managing Director), the company has earned the trust of customers by delivering quality products, reliable service, competitive pricing, and timely deliveries for utility, industrial, and infrastructure projects.
</p>

<p>
  At Vidyut Industrial Corporation, customer satisfaction is at the heart of everything we do. We are committed to providing dependable electrical solutions, maintaining the highest standards of quality, and building long-term relationships through integrity, professionalism, and exceptional service.
</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-white p-8 border border-border card-hover">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-white">
                    <v.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold">{v.title}</h3>
                  <p className="mt-3 text-ink-soft leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section-y bg-white">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">Our Journey</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">Milestones since 1996.</h2>
          </div>
          <div className="mt-16 relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            <div className="space-y-12">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.05}>
                  <div className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className="hidden md:block md:w-1/2" />
                    <div className="absolute left-4 md:left-1/2 h-4 w-4 rounded-full bg-primary ring-4 ring-white -translate-x-1/2 mt-2 shadow-brand" />
                    <div className="pl-12 md:pl-0 md:w-1/2 md:px-8">
                      <div className="text-primary font-display font-bold text-3xl">{t.year}</div>
                      <div className="mt-1 font-semibold text-ink">{t.title}</div>
                      <p className="mt-2 text-sm text-ink-soft leading-relaxed">{t.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      <section className="section-y bg-ink text-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">Quality Policy</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white leading-tight">Every unit tested. Every batch verified.</h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              Quality at Vidyut is not a department — it's a discipline that runs through raw material
              selection, in-process inspection and pre-despatch testing. We measure ourselves by the
              performance our products deliver years after installation.
            </p>
            <Link to="/quality" className="mt-8 btn-ghost-light inline-flex">Read Quality Approach</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {[
                "Compliance with IS 3043, IS 2629, IS 731, IEC 60383 and equivalent standards",
                "Documented in-process inspection at every fabrication stage",
                "Pre-despatch testing including coating, dimensional and continuity checks",
                "Traceable batch records maintained for every consignment",
                "Field feedback loops from long-standing utility customers",
              ].map((line) => (
                <li key={line} className="flex gap-3 items-start">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-white/85">{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
