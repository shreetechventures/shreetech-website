// import {
//   ContactHero,
//   ContactInfo,
//   ContactForm,
//   OfficeSection,
//   FAQSection,
//   ContactCTA,
// } from "@/components/contact";

// import Footer from "@/components/footer";

// export default function ContactPage() {
//   return (
//     <>
//       <ContactHero />

//       <ContactInfo />

//       <ContactForm />

//       <OfficeSection />

//       <FAQSection />

//       <ContactCTA />

//       <Footer />
//     </>
//   );
// }




import { Suspense } from "react";

import {
  ContactHero,
  ContactInfo,
  ContactForm,
  OfficeSection,
  FAQSection,
  ContactCTA,
} from "@/components/contact";

import Footer from "@/components/footer";

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <ContactInfo />

      <Suspense
        fallback={
          <section className="py-24">
            <div className="mx-auto max-w-7xl px-6 text-center">
              <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                Loading contact form...
              </div>
            </div>
          </section>
        }
      >
        <ContactForm />
      </Suspense>

      <OfficeSection />

      <FAQSection />

      <ContactCTA />

      <Footer />
    </>
  );
}