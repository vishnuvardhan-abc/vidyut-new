import { Award, CheckCircle2, Microscope, Package, ShieldCheck, Users } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import qualityImg from "@/assets/quality-testing.jpg";
import heroQuality from "@/assets/hero-quality.jpg";

const PILLARS = [
  { icon: Package, title: "Raw Materials", body: "Steel, copper and polymer sourced only from tested, ISI-marked suppliers with mill certificates." },
  { icon: Microscope, title: "Testing", body: "Coating thickness, dimensional, dielectric and continuity testing on every batch." },
  { icon: ShieldCheck, title: "Inspection", body: "Documented in-process and pre-despatch inspection with traceable batch records." },
  { icon: Award, title: "Quality Assurance", body: "Compliance with IS 3043, IS 2629, IS 731, IEC 60383, IEC 62561 and equivalent standards." },
  { icon: Users, title: "Customer Satisfaction", body: "Field feedback loops from long-standing utility, EPC and contractor customers." },
];

export default function Quality() {
  return (
    <>
      <Seo
        title="Quality — Vidyut Industrial Corporation"
        description="Quality assurance at Vidyut Industrial: raw material selection, in-process inspection, testing, certifications and customer satisfaction."
        path="/quality"
        image={heroQuality}
      />
      <PageHeader
        eyebrow="Quality Approach"
        title="Reliability you can measure — years after installation."
        description="Quality at Vidyut is a discipline that runs from raw material to dispatch. Every unit is traceable, every batch documented."
        crumbs={[{ label: "Quality" }]}
        bgImage={heroQuality}
      />

      <section className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <img src={qualityImg} alt="Quality inspection" className="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">Five Pillars</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">Quality is a system, not a slogan.</h2>
            <ul className="mt-8 space-y-6">
              {PILLARS.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink">{p.title}</div>
                    <p className="mt-1 text-sm text-ink-soft leading-relaxed">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="eyebrow">Certifications & Standards</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold">Manufactured to the standards your specification calls for.</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["IS 3043", "IS 2629", "IS 731", "IEC 60383", "IEC 62561", "IS 7098-1", "IS 2544", "IEC 60502-4"].map((s) => (
              <Reveal key={s}>
                <div className="rounded-xl bg-white border border-border p-6 text-center">
                  <CheckCircle2 className="h-6 w-6 text-primary mx-auto" />
                  <div className="mt-3 font-display font-bold text-ink">{s}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
