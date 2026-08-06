import { ArrowRight, LucideIcon } from "lucide-react";

interface WhyFeatureProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function WhyFeature({
  icon: Icon,
  title,
  description,
}: WhyFeatureProps) {
  return (
    <div
      className="
        group
        border-b
        border-slate-200
        py-8
        transition-all
        duration-300
      "
    >
      <div className="flex items-start gap-5">

        <div
          className="
            mt-1
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-blue-50
            transition-all
            duration-300
            group-hover:bg-blue-600
          "
        >
          <Icon
            className="
              h-6
              w-6
              text-blue-600
              transition-colors
              duration-300
              group-hover:text-white
            "
          />
        </div>

        <div className="flex-1">

          <div className="flex items-center justify-between">

            <h3 className="text-2xl font-bold text-slate-900">
              {title}
            </h3>

            <ArrowRight
              className="
                h-5
                w-5
                text-blue-600
                opacity-0
                transition-all
                duration-300
                group-hover:translate-x-1
                group-hover:opacity-100
              "
            />

          </div>

          <p className="mt-3 leading-8 text-slate-600">
            {description}
          </p>

        </div>

      </div>
    </div>
  );
}