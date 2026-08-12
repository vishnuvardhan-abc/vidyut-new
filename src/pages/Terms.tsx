import { PageHeader } from "@/components/site/PageHeader";
import { Seo } from "@/components/site/Seo";

export default function Terms() {
  return (
    <>
      <Seo title="Terms of Use — Vidyut Industrial Corporation" description="Terms and conditions governing your use of the Vidyut Industrial Corporation website." path="/terms" />
      <PageHeader eyebrow="Legal" title="Terms of Use" crumbs={[{ label: "Terms" }]} />
      <section className="section-y bg-white">
        <div className="container-x max-w-3xl">
          <p className="text-ink-soft leading-relaxed">
            By accessing this website you agree to the following terms. Product information, images and
            specifications are provided in good faith and may be updated without notice. Actual product
            may vary slightly from images shown. For binding specifications, always confirm with our
            sales team at the time of quotation.
          </p>
          <h2 className="mt-8 text-2xl font-bold">Intellectual property</h2>
          <p className="mt-2 text-ink-soft">All content, images and trademarks on this site are the property of Vidyut Industrial Corporation and may not be reproduced without written consent.</p>
          <h2 className="mt-8 text-2xl font-bold">Limitation of liability</h2>
          <p className="mt-2 text-ink-soft">Vidyut Industrial Corporation shall not be liable for any indirect or consequential loss arising from the use of information on this website.</p>
          <h2 className="mt-8 text-2xl font-bold">Governing law</h2>
          <p className="mt-2 text-ink-soft">These terms are governed by the laws of India and any disputes are subject to the exclusive jurisdiction of the courts of Hyderabad, Telangana.</p>
        </div>
      </section>
    </>
  );
}
