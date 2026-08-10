// import {
//   BriefcaseBusiness,
//   Cpu,
//   Handshake,
// } from "lucide-react";

// const items = [
//   {
//     icon: BriefcaseBusiness,
//     title: "Business-First Approach",
//     text: "We understand your goals first",
//   },
//   {
//     icon: Cpu,
//     title: "Modern Technology",
//     text: "Scalable, secure & future-ready",
//   },
//   {
//     icon: Handshake,
//     title: "Long-Term Partnership",
//     text: "We grow when you grow",
//   },
// ];

// export default function HeroFeatures() {
//   return (
//     <div className="mt-14 grid gap-8 sm:grid-cols-3">
//       {items.map((item) => {
//         const Icon = item.icon;

//         return (
//           <div key={item.title} className="flex gap-3">
//             <Icon className="mt-1 h-6 w-6 text-[#2563EB]" />

//             <div>
//               <h4 className="font-semibold text-[#0F172A]">
//                 {item.title}
//               </h4>

//               <p className="mt-1 text-sm text-slate-500">
//                 {item.text}
//               </p>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

import {
  BriefcaseBusiness,
  Cpu,
  Handshake,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Business-First Approach",
    description:
      "Every solution begins with understanding your business objectives before writing a single line of code.",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    description:
      "Built using scalable, secure and future-ready technologies that grow alongside your business.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We don&apos;t just deliver projects—we become your long-term technology partner for continuous growth.",
  },
];

export default function HeroFeatures() {
  return (
    <div className="mt-16 grid gap-6 lg:grid-cols-3">
      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className="
              group
              rounded-3xl
              border
              border-slate-200
              bg-white/80
              p-7
              backdrop-blur
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-blue-200
              hover:shadow-xl
            "
          >
            {/* Icon */}

            <div
              className="
                mb-6
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-gradient-to-br
                from-blue-50
                to-sky-100
                transition-transform
                duration-300
                group-hover:scale-110
                group-hover:rotate-3
              "
            >
              <Icon className="h-8 w-8 text-[#2563EB]" />
            </div>

            {/* Title */}

            <h3 className="text-xl font-bold text-slate-900">
              {feature.title}
            </h3>

            {/* Description */}

            <p className="mt-4 leading-7 text-slate-600">
              {feature.description}
            </p>

            {/* Link */}

            <div className="mt-6 inline-flex items-center font-semibold text-[#2563EB]">
              Learn More

              <ArrowRight
                className="
                  ml-2
                  h-4
                  w-4
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}