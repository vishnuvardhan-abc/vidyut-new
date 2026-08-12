import { Warehouse, Factory, Package, ClipboardCheck, TestTube, Truck } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import infraImg from "@/assets/infra-warehouse.png";
import heroInfra from "@/assets/hero-infrastructure.png";

const CAPABILITIES = [
  { icon: Warehouse, title: "Warehouse", body: "Climate-controlled warehousing with dedicated racking for cables, insulators and hardware." },
  { icon: Factory, title: "Manufacturing", body: "In-house fabrication, forming and finishing for earthing and overhead line hardware." },
  { icon: Package, title: "Packing", body: "Weatherproof crating and palletisation for safe transit to any site in India." },
  { icon: ClipboardCheck, title: "Inspection", body: "Documented in-process and pre-despatch inspection tied to every batch." },
  { icon: TestTube, title: "Quality Testing", body: "Coating thickness, dimensional and continuity testing on every dispatch lot." },
  { icon: Truck, title: "Dispatch", body: "Reliable pan-India logistics with tracked deliveries and on-time performance." },
];

export default function Infrastructure() {
  return (
    <>
      <Seo
        title="Infrastructure — Vidyut Industrial Corporation"
        description="Vidyut's manufacturing, warehousing, packing, inspection, testing and dispatch infrastructure in Secunderabad — built for scale and reliability."
        path="/infrastructure"
        image={heroInfra}
      />
      <PageHeader
        eyebrow="Our Facility"
        title="Purpose-built for electrical manufacturing."
        description="A single-location facility in Secunderabad covering warehousing, fabrication, inspection and dispatch — designed to keep your project schedule intact."
        crumbs={[{ label: "Infrastructure" }]}
        bgImage={heroInfra}
      />

      <section className="section-y bg-white">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05}>
                <div className="h-full rounded-xl bg-white border border-border p-8 card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{c.title}</h3>
                  <p className="mt-3 text-ink-soft leading-relaxed">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-x">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden aspect-[16/9]">
              <img src={infraImg} alt="Vidyut Industrial warehouse" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
              <div className="absolute inset-0 flex items-center p-8 md:p-16">
                <div className="max-w-lg text-white">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">Facility Highlights</span>
                  <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white leading-tight">Built for scale, run with discipline.</h2>
                  <ul className="mt-6 space-y-2 text-white/85">
                    <li>· 25,000+ sq. ft. covered facility</li>
                    <li>· Dedicated fabrication and finishing zones</li>
                    <li>· Large Ready Stock for Immediate Dispatch</li>
                    <li>· Same-day dispatch on ready-stock items</li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
