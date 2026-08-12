import { PageHeader } from "@/components/site/PageHeader";
import { Seo } from "@/components/site/Seo";

export default function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy — Vidyut Industrial Corporation" description="How Vidyut Industrial Corporation collects, uses and protects the personal information you share with us." path="/privacy" />
      <PageHeader eyebrow="Legal" title="Privacy Policy" crumbs={[{ label: "Privacy" }]} />
      <section className="section-y bg-white">
        <div className="container-x max-w-3xl prose prose-neutral">
          <p className="text-ink-soft leading-relaxed">
            Vidyut Industrial Corporation respects your privacy. This policy explains what we collect
            when you contact us, submit an enquiry or browse this website, and how we use that information.
          </p>
          <h2 className="mt-8 text-2xl font-bold">Information we collect</h2>
          <p className="mt-2 text-ink-soft">Name, company, contact details and the product enquiry information you provide via forms or email.</p>
          <h2 className="mt-8 text-2xl font-bold">How we use it</h2>
          <p className="mt-2 text-ink-soft">Solely to respond to your enquiry, prepare quotations and provide after-sales support. We do not sell or rent your data.</p>
          <h2 className="mt-8 text-2xl font-bold">Security</h2>
          <p className="mt-2 text-ink-soft">We take reasonable steps to protect the personal information you share with us against unauthorised access.</p>
          <h2 className="mt-8 text-2xl font-bold">Contact</h2>
          <p className="mt-2 text-ink-soft">For any privacy-related questions, contact us at info@vidyutindustrial.com.</p>
        </div>
      </section>
    </>
  );
}
