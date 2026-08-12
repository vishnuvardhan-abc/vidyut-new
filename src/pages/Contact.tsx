import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { COMPANY } from "@/lib/site-data";
import heroContact from "@/assets/hero-contact.jpg";
import hero from "@/assets/hero-industrial.png";

// const INFO = [
//   { icon: MapPin, label: "Address", value: COMPANY.address },
//   { icon: Phone, label: "Phone", value: COMPANY.phoneDisplay, href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
//   { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
//   { icon: Clock, label: "Working Hours", value: COMPANY.hours },
// ];
const INFO = [
  { icon: MapPin, label: "Address", value: COMPANY.address },
  { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: Clock, label: "Working Hours", value: COMPANY.hours },
];

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact — Vidyut Industrial Corporation"
        description={`Contact Vidyut Industrial Corporation, Secunderabad. Call ${COMPANY.phoneDisplay}, email ${COMPANY.email} or send us an enquiry.`}
        path="/contact"
      />
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Our Sales Team"
        description="Sales, technical support or a custom quote — reach us the way that works for you."
        crumbs={[{ label: "Contact" }]}
        bgImage={hero}
        
      />

      <section className="section-y bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
             {/* Address, Email & Working Hours */}
{INFO.map((i) => (
  <div
    key={i.label}
    className="rounded-xl border border-border p-6 bg-surface"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
      <i.icon className="h-5 w-5" />
    </div>

    <div className="mt-4 text-xs font-semibold tracking-[0.15em] uppercase text-muted-foreground">
      {i.label}
    </div>

    {i.href ? (
      <a
        href={i.href}
        className="mt-1 block font-semibold text-ink hover:text-primary"
      >
        {i.value}
      </a>
    ) : (
      <div className="mt-1 font-semibold text-ink">
        {i.value}
      </div>
    )}
  </div>
))}

{/* Phone Card */}
<div className="rounded-xl border border-border p-6 bg-surface">
  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
    <Phone className="h-5 w-5" />
  </div>

  <div className="mt-4 text-xs font-semibold tracking-[0.15em] uppercase text-muted-foreground">
    Phone
  </div>

  <div className="mt-2 space-y-2">
    <a href="tel:7032777746" className="block font-semibold hover:text-primary">
      +91 70327 77746
    </a>

    <a href="tel:9391059700" className="block font-semibold hover:text-primary">
      +91 93910 59700
    </a>

    <a href="tel:9000878718" className="block font-semibold hover:text-primary">
      +91 90008 78718
    </a>

    <a href="tel:7337331543" className="block font-semibold hover:text-primary">
      +91 73373 31543
    </a>
  </div>
</div>
            </div>
            <div className="mt-6 flex gap-3">
              <Link to="/enquiry" className="btn-primary flex-1">Send Enquiry</Link>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
           <div className="overflow-hidden rounded-3xl shadow-xl border border-border">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d299.61369136359707!2d78.4515260389975!3d17.514338460759763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9021e550bed1%3A0x741e490facf6cb12!2sVidyut%20Industrial%20Corporation!5e0!3m2!1sen!2sin!4v1785124145749!5m2!1sen!2sin"
    width="100%"
    height="500"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    title="Vidyut Industrial Corporation Location"
    className="w-full"
  />
</div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
