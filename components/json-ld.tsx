type JsonLdProps = {
  content: {
    hero: {
      headline: string
    }
    services: {
      title: string
      desc: string
    }[]
    testimonials: {
      name: string
      quote: string
    }[]
  }
}

export default function JsonLd({ content }: JsonLdProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Source One",
        url: "https://msourceone.com", // Replace with actual URL
        logo: "/logo.png", // Replace with actual logo path
        description: "Scale global teams with compliance, payroll, and staffing expertise.",
        sameAs: [
          "https://www.linkedin.com/company/source-one-management-services-pvt-ltd/", // Replace with actual social URLs
          "https://twitter.com/msourceone",
        ],
      },
      ...content.services.map((service) => ({
        "@type": "Service",
        serviceType: service.title,
        description: service.desc,
        provider: {
          "@type": "Organization",
          name: "Source One",
        },
      })),
      ...content.testimonials.map((testimonial) => ({
        "@type": "Review",
        reviewBody: testimonial.quote,
        author: {
          "@type": "Person",
          name: testimonial.name,
        },
        itemReviewed: {
          "@type": "Organization",
          name: "Source One",
        },
      })),
    ],
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
}
