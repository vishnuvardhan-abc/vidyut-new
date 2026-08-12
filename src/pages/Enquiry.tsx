// import { useState } from "react";
// import emailjs from "@emailjs/browser";
// import { CheckCircle2, MessageCircle, Send } from "lucide-react";
// import { PageHeader } from "@/components/site/PageHeader";
// import { Reveal } from "@/components/site/Reveal";
// import { Seo } from "@/components/site/Seo";
// import { allProducts, COMPANY } from "@/lib/site-data";
// import heroEnquiry from "@/assets/hero-enquiry.jpg";

// export default function Enquiry() {
//   const [submitted, setSubmitted] = useState(false);
// const [loading, setLoading] = useState(false);

// const [formData, setFormData] = useState({
//   name: "",
//   company: "",
//   phone: "",
//   email: "",
//   city: "",
//   product: "",
//   quantity: "",
//   message: "",
// });

// const products = allProducts();
// const handleChange = (
//   e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
// ) => {
//   setFormData((prev) => ({
//     ...prev,
//     [e.target.name]: e.target.value,
//   }));
// };;

//   return (
//     <>
//       <Seo
//         title="Send an Enquiry — Vidyut Industrial Corporation"
//         description="Send a product enquiry to Vidyut Industrial Corporation and get a quote within one business day."
//         path="/enquiry"
//       />
//       <PageHeader
//         eyebrow="Enquiry"
//         title="Request a quote."
//         description="Share your requirement and our sales team will respond within one business day with pricing, availability and delivery lead time."
//         crumbs={[{ label: "Enquiry" }]}
//         bgImage={heroEnquiry}
//       />

//       <section className="section-y bg-white">
//         <div className="container-x grid gap-10 lg:grid-cols-[2fr_1fr]">
//           <Reveal>
//             {submitted ? (
//               <div className="rounded-2xl border border-border p-10 text-center bg-surface">
//                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto">
//                   <CheckCircle2 className="h-8 w-8" />
//                 </div>
//                 <h2 className="mt-6 text-2xl font-bold">Enquiry received.</h2>
//                 <p className="mt-3 text-ink-soft">Thank you — we've got your details and will get back within one business day.</p>
//                 <button className="btn-outline mt-8" onClick={() => setSubmitted(false)}>Send another enquiry</button>
//               </div>
//             ) : (
//               <form
//                 onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
//                 className="rounded-2xl border border-border p-8 md:p-10 bg-white shadow-card"
//               >
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field
//   label="Name *"
//   name="name"
//   required
//   value={formData.name}
//   onChange={handleChange}
// />

// <Field
//   label="Company"
//   name="company"
//   value={formData.company}
//   onChange={handleChange}
// />

// <Field
//   label="Phone *"
//   name="phone"
//   type="tel"
//   required
//   value={formData.phone}
//   onChange={handleChange}
// />

// <Field
//   label="Email *"
//   name="email"
//   type="email"
//   required
//   value={formData.email}
//   onChange={handleChange}
// />

// <Field
//   label="City"
//   name="city"
//   value={formData.city}
//   onChange={handleChange}
// />

// <Field
//   label="Quantity"
//   name="quantity"
//   value={formData.quantity}
//   onChange={handleChange}
// />
//                   <div className="flex flex-col gap-1.5">
//                     <label className="text-xs font-semibold tracking-wide text-ink uppercase">Product</label>
//                     <select
//   name="product"
//   value={formData.product}
//   onChange={handleChange}
//   className="rounded-md border border-input px-4 py-3 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
// >
//                       <option value="">Select product…</option>
//                       {products.map((p) => (
//                         <option key={p.slug} value={p.slug}>{p.name}</option>
//                       ))}
//                     </select>
//                   </div>
//                   <Field
//   label="Quantity"
//   name="quantity"
//   value={formData.quantity}
//   onChange={handleChange}
// />
//                 </div>
//                 <div className="mt-5 flex flex-col gap-1.5">
//                   <label className="text-xs font-semibold tracking-wide text-ink uppercase">Requirement / Message</label>
//                   <textarea
//   name="message"
//   rows={5}
//   value={formData.message}
//   onChange={handleChange}
//   className="rounded-md border border-input px-4 py-3 bg-white text-ink resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
//   placeholder="Sizes, specifications, delivery location, timeline…"
// />
//                 </div>
//                 <div className="mt-8 flex flex-wrap gap-3">
//                   <button type="submit" className="btn-primary">
//                     Submit Enquiry <Send className="h-4 w-4" />
//                   </button>
//                   <a
//                     href={`https://wa.me/${COMPANY.whatsapp}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="btn-outline"
//                   >
//                     <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
//                   </a>
//                 </div>
//               </form>
//             )}
//           </Reveal>

//           <Reveal delay={0.1}>
//             <aside className="rounded-2xl bg-ink text-white p-8 space-y-6 sticky top-28">
//               <div>
//                 <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">Talk to Sales</span>
//                 <h3 className="mt-3 text-2xl font-bold text-white">Faster than a form?</h3>
//                 <p className="mt-2 text-white/70 text-sm">Call, WhatsApp or email — a human will pick up.</p>
//               </div>
//               <ul className="space-y-4 text-sm">
//                 <li>
//                   <div className="text-white/50 text-xs uppercase tracking-wider">Phone</div>
//                   <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="text-white font-semibold hover:text-primary">
//                     {COMPANY.phoneDisplay}
//                   </a>
//                 </li>
//                 <li>
//                   <div className="text-white/50 text-xs uppercase tracking-wider">Email</div>
//                   <a href={`mailto:${COMPANY.email}`} className="text-white font-semibold hover:text-primary">{COMPANY.email}</a>
//                 </li>
//                 <li>
//                   <div className="text-white/50 text-xs uppercase tracking-wider">Hours</div>
//                   <div className="text-white/85">{COMPANY.hours}</div>
//                 </li>
//               </ul>
//             </aside>
//           </Reveal>
//         </div>
//       </section>
//     </>
//   );
// }

// // function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
// //   return (
// //     <div className="flex flex-col gap-1.5">
// //       <label htmlFor={name} className="text-xs font-semibold tracking-wide text-ink uppercase">{label}</label>
// //       <input
// //         id={name}
// //         name={name}
// //         type={type}
// //         required={required}
// //         className="rounded-md border border-input px-4 py-3 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
// //       />
// //     </div>
// //   );
// // }

// function Field({
//   label,
//   name,
//   type = "text",
//   required,
//   value,
//   onChange,
// }: {
//   label: string;
//   name: string;
//   type?: string;
//   required?: boolean;
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
// }) {
//   return (
//     <div className="flex flex-col gap-1.5">
//       <label
//         htmlFor={name}
//         className="text-xs font-semibold tracking-wide text-ink uppercase"
//       >
//         {label}
//       </label>

//       <input
//         id={name}
//         name={name}
//         type={type}
//         required={required}
//         value={value}
//         onChange={onChange}
//         className="rounded-md border border-input px-4 py-3 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
//       />
//     </div>
//   );
// }


// new enquiry form

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle2, MessageCircle, Send, Loader2 } from "lucide-react";

emailjs.init({
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
});

import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { allProducts, COMPANY } from "@/lib/site-data";
import heroEnquiry from "@/assets/hero-enquiry.jpg";

export default function Enquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    city: "",
    product: "",
    quantity: "",
    message: "",
  });

  const products = allProducts();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    try {

      console.log("Service ID:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
  console.log("Template ID:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
  console.log("Public Key:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

     await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  {
    name: formData.name,
    company: formData.company,
    phone: formData.phone,
    email: formData.email,
    city: formData.city,
    product: formData.product,
    quantity: formData.quantity,
    message: formData.message,
    time: new Date().toLocaleString(),
  }
);

      setSubmitted(true);

      setFormData({
        name: "",
        company: "",
        phone: "",
        email: "",
        city: "",
        product: "",
        quantity: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to send enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="Send an Enquiry — Vidyut Industrial Corporation"
        description="Send a product enquiry to Vidyut Industrial Corporation and get a quote within one business day."
        path="/enquiry"
      />

      <PageHeader
        eyebrow="Enquiry"
        title="Request a quote."
        description="Share your requirement and our sales team will respond within one business day with pricing, availability and delivery lead time."
        crumbs={[{ label: "Enquiry" }]}
        bgImage={heroEnquiry}
      />

      <section className="section-y bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            {submitted ? (
              <div className="rounded-2xl border border-border p-10 text-center bg-surface">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  Enquiry received.
                </h2>

                <p className="mt-3 text-ink-soft">
                  Thank you — we've got your enquiry and our sales team will
                  contact you within one business day.
                </p>

                <button
                  className="btn-outline mt-8"
                  onClick={() => setSubmitted(false)}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border p-8 md:p-10 bg-white shadow-card"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                                  <Field
                    label="Name *"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <Field
                    label="Company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                  />

                  <Field
                    label="Phone *"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                  />

                  <Field
                    label="Email *"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <Field
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold tracking-wide text-ink uppercase">
                      Product
                    </label>

                    <select
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="rounded-md border border-input px-4 py-3 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    >
                      <option value="">Select product...</option>

                      {products.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Field
                    label="Quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                  />
                </div>

                <div className="mt-5 flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-ink uppercase">
                    Requirement / Message
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="rounded-md border border-input px-4 py-3 bg-white text-ink resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    placeholder="Sizes, specifications, delivery location, timeline..."
                  />
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Submit Enquiry
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="rounded-2xl bg-ink text-white p-8 space-y-6 sticky top-28">
              <div>
                <span className="text-primary text-xs font-semibold tracking-[0.2em] uppercase">
                  Talk to Sales
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  Faster than a form?
                </h3>

                <p className="mt-2 text-white/70 text-sm">
                  Call, WhatsApp or email — a human will pick up.
                </p>
              </div>

              <ul className="space-y-4 text-sm">
            <li>
  <div className="text-white/50 text-xs uppercase tracking-wider">
    Phone
  </div>

  <p className="text-white">{COMPANY.phoneDisplay}</p>
  <p className="text-white">{COMPANY.phoneDisplay2}</p>
  <p className="text-white">{COMPANY.phoneDisplay3}</p>
  <p className="text-white">{COMPANY.phoneDisplay4}</p>
</li>

                <li>
                  <div className="text-white/50 text-xs uppercase tracking-wider">
                    Email
                  </div>

                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-white font-semibold hover:text-primary"
                  >
                    {COMPANY.email}
                  </a>
                </li>

                <li>
                  <div className="text-white/50 text-xs uppercase tracking-wider">
                    Hours
                  </div>

                  <div className="text-white/85">
                    {COMPANY.hours}
                  </div>
                </li>
              </ul>
            </aside>
          </Reveal>
        </div>
      </section>
          </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-xs font-semibold tracking-wide text-ink uppercase"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="rounded-md border border-input px-4 py-3 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
      />
    </div>
  );
}