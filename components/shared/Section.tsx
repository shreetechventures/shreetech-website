// import { cn } from "@/lib/utils";
// import { ReactNode } from "react";

// interface SectionProps {
//   children: ReactNode;
//   className?: string;
// }

// export default function Section({
//   children,
//   className,
// }: SectionProps) {
//   return (
//     <section
//       className={cn(
//         "py-20 md:py-28",
//         className
//       )}
//     >
//       {children}
//     </section>
//   );
// }

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({
  id,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-10 md:py-28 lg:py-32",
        className
      )}
    >
      {children}
    </section>
  );
}