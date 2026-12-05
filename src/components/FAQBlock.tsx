import FAQJsonLd, { type FAQItem } from "@/components/FAQJsonLd";
import FAQSection from "@/components/FAQSection";

export type { FAQItem };

type FAQGroup = { heading?: string; faqs: FAQItem[] };

/**
 * Renders the visible FAQ and the FAQPage JSON-LD from the same objects.
 * Grouped sections still share one FAQPage so the markup cannot drift from the text.
 */
export default function FAQBlock({ groups }: { groups: FAQGroup[] }) {
  const faqs = groups.flatMap((group) => group.faqs);
  if (faqs.length === 0) return null;
  return (
    <>
      <FAQJsonLd faqs={faqs} />
      {groups.map((group) => (
        <FAQSection key={group.heading ?? group.faqs[0]?.question ?? "faq"} faqs={group.faqs} heading={group.heading} />
      ))}
    </>
  );
}
