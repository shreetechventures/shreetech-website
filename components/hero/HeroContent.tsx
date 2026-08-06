import HeroButtons from "./HeroButtons";
import HeroFeatures from "./HeroFeatures";
import HeroScroll from "./HeroScroll";

export default function HeroContent() {
  return (
    <div className="max-w-xl">

      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
        TECHNOLOGY PARTNER FOR GROWING BUSINESSES
      </p>

      <h1 className="mt-6 text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-[#0F172A] lg:text-[64px]">

        Your Business Has Goals.

        <br />

        <span className="text-[#2563EB]">
          We Build the Technology
        </span>

        <br />

        <span className="text-[#2563EB]">
          to Achieve Them.
        </span>

      </h1>

      <p className="mt-8 max-w-xl text-xl leading-9 text-slate-600">
        Every growing business faces different challenges. Whether you need a
        powerful website, custom software, AI automation, or digital marketing,
        we create practical technology solutions that help your business move
        forward with confidence.
      </p>

      <HeroButtons />

      <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
        <svg
          className="h-5 w-5 text-[#2563EB]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>

        No pressure. No obligation. Just a conversation about your business
        goals.
      </div>

      <HeroFeatures />

      <HeroScroll />

    </div>
  );
}