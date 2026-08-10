// import HeroButtons from "./HeroButtons";
// import HeroFeatures from "./HeroFeatures";
// import HeroScroll from "./HeroScroll";

// export default function HeroContent() {
//   return (
//     <div className="max-w-xl">

//       <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
//         TECHNOLOGY PARTNER FOR GROWING BUSINESSES
//       </p>

//       <h1 className="mt-6 text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-[#0F172A] lg:text-[64px]">

//         Your Business Has Goals.

//         <br />

//         <span className="text-[#2563EB]">
//           We Build the Technology
//         </span>

//         <br />

//         <span className="text-[#2563EB]">
//           to Achieve Them.
//         </span>

//       </h1>

//       <p className="mt-8 max-w-xl text-xl leading-9 text-slate-600">
//         Every growing business faces different challenges. Whether you need a
//         powerful website, custom software, AI automation, or digital marketing,
//         we create practical technology solutions that help your business move
//         forward with confidence.
//       </p>

//       <HeroButtons />

//       <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
//         <svg
//           className="h-5 w-5 text-[#2563EB]"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           viewBox="0 0 24 24"
//         >
//           <path d="M5 13l4 4L19 7" />
//         </svg>

//         No pressure. No obligation. Just a conversation about your business
//         goals.
//       </div>

//       <HeroFeatures />

//       <HeroScroll />

//     </div>
//   );
// }


import { CheckCircle2 } from "lucide-react";

import HeroButtons from "./HeroButtons";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">

      {/* Badge */}

      <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5">
        <span className="mr-3 h-2 w-2 rounded-full bg-[#2563EB]" />

        <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#2563EB]">
          Technology Partner For Growing Businesses
        </span>
      </div>

      {/* Heading */}

      <h1
        className="
          mt-8
          text-5xl
          font-black
          leading-[1.02]
          tracking-[-0.04em]
          text-slate-900

          sm:text-6xl
          lg:text-7xl
          xl:text-[76px]
        "
      >
        Your Business
        <br />

        Has Goals.
        <br />

        <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">
          We Build The Technology
        </span>

        <br />

        <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">
          To Achieve Them.
        </span>
      </h1>

      {/* Description */}

      <p className="mt-8 max-w-[620px] text-lg leading-8 text-slate-600">
        We help businesses grow through modern websites, custom software,
        AI automation, HRMS solutions, mobile applications and digital
        marketing.
      </p>

      {/* Buttons */}

      <HeroButtons />

      {/* Trust */}

      <div className="mt-8 flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
          <CheckCircle2 className="h-5 w-5 text-[#2563EB]" />
        </div>

        <p className="text-sm leading-6 text-slate-600">
          No pressure. No obligation. Just a conversation about your
          business goals.
        </p>
      </div>

    </div>
  );
}