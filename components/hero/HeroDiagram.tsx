import HeroCenter from "./HeroCenter";
import HeroNode from "./HeroNode";

import { heroNodes } from "@/content/diagram";

export default function HeroDiagram() {
  return (
    <div className="relative hidden lg:flex items-center justify-center">

      <div className="relative h-[650px] w-[650px]">

        {/* Background Glow */}
        <div className="absolute inset-0 rounded-full bg-blue-50 blur-3xl opacity-70" />

        {/* SVG Layer */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 650 650"
          fill="none"
        >
          {/* Outer Ring */}
          <circle
            cx="325"
            cy="325"
            r="260"
            stroke="#DBEAFE"
            strokeWidth="2"
          />

          {/* Inner Ring */}
          <circle
            cx="325"
            cy="325"
            r="170"
            stroke="#E0E7FF"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Connection Lines */}
          <line x1="325" y1="325" x2="325" y2="90" stroke="#BFDBFE" strokeWidth="2" />
          <line x1="325" y1="325" x2="520" y2="180" stroke="#BFDBFE" strokeWidth="2" />
          <line x1="325" y1="325" x2="520" y2="470" stroke="#BFDBFE" strokeWidth="2" />
          <line x1="325" y1="325" x2="325" y2="560" stroke="#BFDBFE" strokeWidth="2" />
          <line x1="325" y1="325" x2="130" y2="470" stroke="#BFDBFE" strokeWidth="2" />
          <line x1="325" y1="325" x2="130" y2="180" stroke="#BFDBFE" strokeWidth="2" />
        </svg>

        <HeroCenter />

        {heroNodes.map((node) => (
          <HeroNode
            key={node.title}
            {...node}
          />
        ))}

      </div>

    </div>
  );
}