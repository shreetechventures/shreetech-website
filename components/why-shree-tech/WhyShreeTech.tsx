// import { whyShreeTech } from "@/content/why-shree-tech";
// import WhyCard from "./WhyCard";

// export default function WhyShreeTech() {
//   return (
//     <section className="bg-white py-28">
//       <div className="mx-auto max-w-7xl px-6 lg:px-8">
//         {/* Section Header */}
//         <div className="mx-auto max-w-3xl text-center">
//           <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
//             WHY SHREE TECH
//           </span>

//           <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
//             Why Businesses
//             <br />
//             Choose Shree Tech
//           </h2>

//           <p className="mt-6 text-xl leading-9 text-slate-600">
//             We combine technology, business strategy, and long-term partnership
//             to help businesses grow with confidence.
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//           {whyShreeTech.map((item) => (
//             <WhyCard
//               key={item.title}
//               icon={item.icon}
//               title={item.title}
//               description={item.description}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




import Link from "next/link";

import {
  whyCTA,
  whyFeatures,
} from "@/content/why-shree-tech";

import { Section, Container, SectionHeader } from "@/components/shared";

import WhyFeature from "./WhyFeature";

export default function WhyShreeTech() {
  const CTAIcon = whyCTA.button.icon;

  return (
    <Section id="why-shree-tech" className="bg-white">
      <Container>
        <div className="grid gap-20 lg:grid-cols-2 lg:gap-24">
          {/* Left */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              badge="WHY SHREE TECH"
              title="Technology Built Around Your Business."
              description="We don&apos;t just build websites and software. We become your long-term technology partner, helping your business grow through practical digital solutions."
              align="left"
            />

            <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <h3 className="text-2xl font-bold text-slate-900">
                {whyCTA.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {whyCTA.description}
              </p>

              <Link
                href={whyCTA.button.href}
                className="
                  mt-8
                  inline-flex
                  items-center
                  rounded-2xl
                  bg-[#0D1B5E]
                  px-7
                  py-4
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                {whyCTA.button.label}

                <CTAIcon className="ml-3 h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Right */}
          <div>
            {whyFeatures.map((feature) => (
              <WhyFeature
                key={feature.title}
                {...feature}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}