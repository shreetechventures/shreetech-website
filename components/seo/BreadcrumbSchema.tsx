import JsonLd from "./JsonLd";

import { absoluteUrl } from "@/lib/seo";

interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList for inner pages. "Home" is added automatically. */
export default function BreadcrumbSchema({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...items];

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      }}
    />
  );
}
