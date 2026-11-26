import JsonLd from "./JsonLd";

interface Faq {
  question: string;
  answer: string;
}

/** FAQPage structured data. Only pass questions that are visible on the page. */
export default function FaqSchema({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }}
    />
  );
}
