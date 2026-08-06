export default function HeroCenter() {
  return (
    <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">

      {/* Glow */}
      <div className="absolute inset-0 scale-125 rounded-full bg-blue-500/20 blur-3xl" />

      {/* Main Circle */}
      <div
        className="
          relative
          flex
          h-56
          w-56
          items-center
          justify-center
          rounded-full
          border-4
          border-white
          bg-gradient-to-br
          from-[#2563EB]
          via-[#1D4ED8]
          to-[#0D1B5E]
          shadow-[0_25px_60px_rgba(37,99,235,0.35)]
        "
      >
        {/* Inner Ring */}
        <div className="absolute inset-3 rounded-full border border-white/20" />

        {/* Content */}
        <div className="relative text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-100">
            Shree Tech
          </p>

          <h3 className="mt-2 text-4xl font-extrabold leading-none text-white">
            Business
          </h3>

          <h3 className="text-4xl font-extrabold leading-none text-white">
            Growth
          </h3>

          <p className="mt-3 text-sm font-medium text-blue-100">
            Technology Partner
          </p>

        </div>
      </div>

    </div>
  );
}