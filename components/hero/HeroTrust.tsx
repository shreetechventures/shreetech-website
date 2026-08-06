import { CheckCircle2 } from "lucide-react";

interface HeroTrustProps {
  items: string[];
}

export default function HeroTrust({
  items,
}: HeroTrustProps) {
  return (
    <div className="grid grid-cols-1 gap-4 pt-10 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-center gap-3"
        >
          <CheckCircle2 className="h-5 w-5 text-green-600" />

          <span className="text-sm font-medium text-slate-700">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}