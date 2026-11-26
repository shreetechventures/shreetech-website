// import HeroContent from "./HeroContent";
// import HeroDiagram from "./HeroDiagram";

// export default function Hero() {
//   return (
//     <section
//       className="relative overflow-hidden bg-gradient-to-b
// from-white
// via-white
// to-blue-50/40"
//     >
//       <div className="mx-auto max-w-7xl px-6 lg:px-8">
//         <div className="grid min-h-[calc(100vh-130px)] items-center gap-10 lg:gap-8 py-24 lg:grid-cols-2">
//           <HeroContent />

//           <HeroDiagram />
//         </div>
//       </div>
//     </section>
//   );
// }

import HeroContent from "./HeroContent";
import HeroDiagram from "./HeroDiagram";
import HeroFeatures from "./HeroFeatures";
import HeroScroll from "./HeroScroll";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -left-64 -top-56 h-[760px] w-[760px] rounded-full bg-blue-100/70 blur-[200px]" />

        <div className="absolute -right-64 top-10 h-[760px] w-[760px] rounded-full bg-sky-100/70 blur-[200px]" />

        <div className="absolute bottom-[-340px] left-1/2 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-blue-50 blur-[240px]" />

        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/10 blur-[120px]" />

        <div
          className="
            absolute
            inset-0
            opacity-[0.045]
            [background-image:radial-gradient(#2563EB_1px,transparent_1px)]
            [background-size:34px_34px]
          "
        />

      </div>

      {/* Hero */}

      <div className="relative mx-auto max-w-[1500px] px-6 lg:px-10">

        <div
          className="
            grid
            min-h-[calc(100vh-88px)]
            items-center
            gap-10 lg:gap-8
            py-20
lg:grid-cols-[1fr_1fr]          "
        >
          <HeroContent />

<div className="hidden min-w-0 items-center justify-center lg:flex">
            <HeroDiagram />
          </div>
        </div>

        {/* Scroll */}

        <div className="pb-10">
          <HeroScroll />
        </div>

      </div>

      {/* Features */}

      <div className="relative border-t border-slate-100 bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <HeroFeatures />
        </div>
      </div>

    </section>
  );
}