import {
  BriefcaseBusiness,
  Cpu,
  Handshake,
} from "lucide-react";

const items = [
  {
    icon: BriefcaseBusiness,
    title: "Business-First Approach",
    text: "We understand your goals first",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    text: "Scalable, secure & future-ready",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    text: "We grow when you grow",
  },
];

export default function HeroFeatures() {
  return (
    <div className="mt-14 grid gap-8 sm:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div key={item.title} className="flex gap-3">
            <Icon className="mt-1 h-6 w-6 text-[#2563EB]" />

            <div>
              <h4 className="font-semibold text-[#0F172A]">
                {item.title}
              </h4>

              <p className="mt-1 text-sm text-slate-500">
                {item.text}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}