// import { cn } from "@/lib/utils";
// import { ReactNode } from "react";

// interface ContainerProps {
//   children: ReactNode;
//   className?: string;
// }

// export default function Container({
//   children,
//   className,
// }: ContainerProps) {
//   return (
//     <div
//       className={cn(
//         "mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8",
//         className
//       )}
//     >
//       {children}
//     </div>
//   );
// }

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 xl:px-16",
        className
      )}
    >
      {children}
    </div>
  );
}