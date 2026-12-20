import { ORG_ID, SITE_URL, absoluteUrl, breadcrumbList } from "@/lib/seo";

type CitySeoInput = {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  areaServed: string[];
  breadcrumbName: string;
  faqs: Array<{ question: string; answer: string }>;
};

export function buildCityJsonLd({
  path,
  name,
  description,
  serviceType,
  areaServed,
  breadcrumbName,
  faqs,
}: CitySeoInput) {
  const pageUrl = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
        },
        about: {
          "@id": ORG_ID,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      {
        ...breadcrumbList([
          { name: "Home", path: "/" },
          { name: breadcrumbName, path },
        ]),
        "@id": `${pageUrl}#breadcrumb`,
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: serviceType,
        serviceType,
        description,
        provider: {
          "@id": ORG_ID,
        },
        areaServed: areaServed.map((city) => ({
          "@type": "City",
          name: city,
        })),
        audience: {
          "@type": "BusinessAudience",
          audienceType:
            "Furniture makers, sofa manufacturers, upholstery workshops and fabric retailers",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
