import { CLINIC_DATA } from "@/data/clinic";
import { GOOGLE_REVIEWS } from "@/data/reviews";

export function generateClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "MedicalBusiness", "LocalBusiness"],
    "@id": "https://odontocompanylapapr.pages.dev/#clinic",
    name: CLINIC_DATA.fullName,
    alternateName: "OdontoCompany Lapa",
    description: CLINIC_DATA.tagline,
    url: "https://odontocompanylapapr.pages.dev",
    logo: "https://odontocompanylapapr.pages.dev/logo-light.webp",
    image: [
      "https://odontocompanylapapr.pages.dev/og-image.jpg",
      "https://odontocompanylapapr.pages.dev/hero_desktop.webp",
      "https://odontocompanylapapr.pages.dev/fotos%20da%20cl%C3%ADnica/Exterior-rua.webp",
      "https://odontocompanylapapr.pages.dev/fotos%20da%20cl%C3%ADnica/recep%C3%A7%C3%A3o.webp"
    ],
    telephone: CLINIC_DATA.phone,
    email: CLINIC_DATA.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${CLINIC_DATA.address.street}, ${CLINIC_DATA.address.complement}`,
      addressLocality: CLINIC_DATA.address.city,
      addressRegion: CLINIC_DATA.address.state,
      postalCode: CLINIC_DATA.address.cep,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -25.6178,
      longitude: -49.7185,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "12:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: GOOGLE_REVIEWS.length.toString(),
      bestRating: "5",
      worstRating: "1",
    },
    review: GOOGLE_REVIEWS.slice(0, 5).map((rev) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: rev.author,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: rev.rating.toString(),
      },
      reviewBody: rev.comment,
    })),
    healthPlanNetworkId: "UNIMED",
    medicalSpecialty: [
      "Dentistry",
      "Orthodontics",
      "Prosthodontics",
      "Periodontics",
      "Endodontics",
      "Pediatric Dentistry",
    ],
  };
}
