import HeroContent from "./HeroContent";
import HeroDiagram from "./HeroDiagram";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b
from-white
via-white
to-blue-50/40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid min-h-[calc(100vh-130px)] items-center gap-20 py-24 lg:grid-cols-2">
          <HeroContent />

          <HeroDiagram />
        </div>
      </div>
    </section>
  );
}
