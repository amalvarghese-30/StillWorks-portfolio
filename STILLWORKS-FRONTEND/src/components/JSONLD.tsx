// STILLWORKS-FRONTEND/src/components/JSONLD.tsx
import { Helmet } from "react-helmet-async";

interface JSONLDProps {
    type: "Organization" | "LocalBusiness" | "Service" | "CreativeWork";
    data: Record<string, any>;
}

export const JSONLD = ({ type, data }: JSONLDProps) => {
    const baseSchema = {
        "@context": "https://schema.org",
        "@type": type,
        ...data,
    };

    return (
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(baseSchema)}</script>
        </Helmet>
    );
};

// Pre-configured Organization schema
export const OrganizationSchema = () => (
    <JSONLD
        type="Organization"
        data={{
            name: "Stillworks",
            url: "https://stillworks.in/",
            logo: "https://stillworks.in/logo-light.svg",
            sameAs: [
                "https://linkedin.com/company/stillworks",
                "https://instagram.com/stillworks.in",
            ],
            description: "We build automation-powered websites that increase conversions and reduce manual work.",
            address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
            },
            contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9987231107",
                contactType: "customer service",
                email: "stillworksindia@gmail.com",
            },
        }}
    />
);

// Service schema for homepage
export const ServiceSchema = () => (
    <JSONLD
        type="Service"
        data={{
            name: "Website Automation & Development",
            provider: {
                "@type": "Organization",
                name: "Stillworks",
            },
            description: "Custom web development and marketing automation systems that increase conversions and reduce manual work.",
            areaServed: "Worldwide",
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Services",
                itemListElement: [
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Web & Software Development",
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Marketing Automation",
                        },
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Digital Strategy",
                        },
                    },
                ],
            },
        }}
    />
);