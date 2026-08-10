// export default function HeroCenter() {
//   return (
//     <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">

//       {/* Glow */}
//       <div className="absolute inset-0 scale-125 rounded-full bg-blue-500/20 blur-3xl" />

//       {/* Main Circle */}
//       <div
//         className="
//           relative
//           flex
//           h-56
//           w-56
//           items-center
//           justify-center
//           rounded-full
//           border-4
//           border-white
//           bg-gradient-to-br
//           from-[#2563EB]
//           via-[#1D4ED8]
//           to-[#0D1B5E]
//           shadow-[0_25px_60px_rgba(37,99,235,0.35)]
//         "
//       >
//         {/* Inner Ring */}
//         <div className="absolute inset-3 rounded-full border border-white/20" />

//         {/* Content */}
//         <div className="relative text-center">

//           <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-100">
//             Shree Tech
//           </p>

//           <h3 className="mt-2 text-4xl font-extrabold leading-none text-white">
//             Business
//           </h3>

//           <h3 className="text-4xl font-extrabold leading-none text-white">
//             Growth
//           </h3>

//           <p className="mt-3 text-sm font-medium text-blue-100">
//             Technology Partner
//           </p>

//         </div>
//       </div>

//     </div>
//   );
// }



export default function HeroCenter() {
  return (
    <div className="relative flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute h-[420px] w-[420px] rounded-full bg-blue-400/10 blur-[130px]" />

      <div className="absolute h-[300px] w-[300px] rounded-full bg-sky-300/10 blur-[90px]" />

      {/* Animated Rings */}

      <div className="absolute h-[300px] w-[300px] rounded-full border border-blue-200/30 animate-ping [animation-duration:6s]" />

      <div className="absolute h-[270px] w-[270px] rounded-full border border-blue-200/40" />

      <div className="absolute h-[245px] w-[245px] rounded-full border border-white/40" />

      {/* Main Circle */}

      <div
        className="
          relative
          flex
          h-[210px]
          w-[210px]
          items-center
          justify-center
          overflow-hidden
          rounded-full
          border-[6px]
          border-white/90
          bg-gradient-to-br
          from-[#3B82F6]
          via-[#2563EB]
          to-[#0D1B5E]
          shadow-[0_40px_120px_rgba(37,99,235,.45)]
          transition-all
          duration-500
          hover:scale-[1.03]
        "
      >
        {/* Top Highlight */}

        <div className="absolute left-8 top-8 h-20 w-20 rounded-full bg-white/15 blur-2xl" />

        {/* Bottom Highlight */}

        <div className="absolute bottom-6 right-8 h-14 w-14 rounded-full bg-white/10 blur-xl" />

        {/* Inner Border */}

        <div className="absolute inset-4 rounded-full border border-white/20" />

        {/* Radial Overlay */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.22),transparent_65%)]" />

        {/* Content */}

        <div className="relative z-10 text-center">

          <span className="text-[11px] font-semibold uppercase tracking-[0.45em] text-blue-100">
            SHREE TECH
          </span>

          <h2 className="mt-5 text-[42px] font-black leading-none tracking-tight text-white">
            Business
          </h2>

          <h2 className="text-[42px] font-black leading-none tracking-tight text-white">
            Growth
          </h2>

          <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-white/70 to-transparent" />

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-blue-100">
            Technology Partner
          </p>

        </div>
      </div>
    </div>
  );
}