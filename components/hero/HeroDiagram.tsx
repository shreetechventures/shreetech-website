// (older commented-out versions removed)
"use client";

import { useEffect, useRef, useState } from "react";

import HeroCenter from "./HeroCenter";
import HeroNode from "./HeroNode";

import { heroNodes } from "@/content/diagram";

const CANVAS = 700;

/** Scales the fixed 700px diagram to fit whatever width its column has. */
export default function HeroDiagram() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / CANVAS));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative w-full max-w-[700px]"
      style={{ height: CANVAS * scale }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: CANVAS, height: CANVAS, transform: `scale(${scale})` }}
      >
        <DiagramCanvas />
      </div>
    </div>
  );
}

function DiagramCanvas() {
  return (
    <div className="relative flex h-[700px] w-[700px] items-center justify-center">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-100/70 to-sky-100/50 blur-[180px]" />

      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-50/80 blur-[140px]" />

      {/* Decorative Blur */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,.04),transparent_70%)]" />

      {/* Floating Dots */}
      {[
        "left-14 top-20",
        "left-24 top-48",
        "left-10 bottom-32",
        "left-44 bottom-12",
        "right-20 top-16",
        "right-8 top-56",
        "right-16 bottom-24",
        "right-40 bottom-8",
        "top-10 left-1/2",
        "bottom-10 left-1/2",
        "top-1/2 left-6",
        "top-1/2 right-6",
      ].map((position, index) => (
        <div
          key={index}
          className={`absolute ${position} h-2.5 w-2.5 rounded-full bg-blue-300/70 animate-pulse`}
          style={{
            animationDelay: `${index * 0.4}s`,
            animationDuration: "5s",
          }}
        />
      ))}

      {/* Orbit */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 900 900"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
      >
        <defs>
          <linearGradient id="orbitGradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="900" y2="900">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>

        {/* Outer Circle */}
        <circle
          cx="450"
          cy="450"
          r="200"
          stroke="url(#orbitGradient)"
          strokeWidth="2"
          opacity=".45"
        />

        {/* Middle Circle */}
        <circle
          cx="450"
          cy="450"
          r="255"
          stroke="#BFDBFE"
          strokeWidth="2"
          strokeDasharray="8 8"
          opacity=".7"
        />

        {/* Inner Circle */}
        <circle cx="450" cy="450" r="140" stroke="#DBEAFE" strokeWidth="2" />

        {/* Connection Lines */}

<g
  stroke="url(#orbitGradient)"
  strokeWidth="2"
  opacity=".8"
>
  {/* Website */}
  <line x1="450" y1="450" x2="450" y2="80" />

  {/* AI */}
  <line x1="450" y1="450" x2="735" y2="200" />

  {/* HRMS */}
  <line x1="450" y1="450" x2="735" y2="700" />

  {/* Digital Marketing */}
  <line x1="450" y1="450" x2="450" y2="820" />

  {/* Smart Review */}
  <line x1="450" y1="450" x2="165" y2="700" />

  {/* Mobile Apps */}
  <line x1="450" y1="450" x2="165" y2="200" />
</g>

        {/* End Points */}
        {[
          [450, 80],
          [735, 200],
          [735, 700],
          [450, 820],
          [165, 700],
          [165, 200],
        ].map(([x, y], index) => (
          <g key={index}>
            <circle cx={x} cy={y} r="22" fill="#2563EB" opacity=".10" />

            <circle cx={x} cy={y} r="11" fill="#2563EB" />

            <circle cx={x} cy={y} r="5" fill="#ffffff" />
          </g>
        ))}
      </svg>

      {/* Center */}
      <div className="relative z-20 animate-[pulse_6s_ease-in-out_infinite]">
        <HeroCenter />
      </div>

      {/* Nodes */}
      {heroNodes.map((node, index) => (
        <div
          key={node.title}
          className="animate-[float_7s_ease-in-out_infinite]"
          style={{
            animationDelay: `${index * 0.5}s`,
          }}
        >
          <HeroNode {...node} />
        </div>
      ))}
    </div>
  );
}
