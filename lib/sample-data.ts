import type { Service, Offer } from "@/lib/types";

export const sampleServices: Service[] = [
  {
    id: "1",
    title: "Luxury Hair Styling",
    slug: "luxury-hair-styling",
    short_description: "Premium cut, blowdry and styling for special days.",
    description: "A polished salon styling experience with consultation, wash, cut and finish.",
    price: 4500,
    sale_price: 3999,
    duration_minutes: 60,
    image_url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200",
    gallery: [],
    is_featured: true,
    is_active: true
  },
  {
    id: "2",
    title: "Bridal Makeup",
    slug: "bridal-makeup",
    short_description: "Soft glam, luxury bridal makeup and long-wear finish.",
    description: "Complete bridal glam with skin prep, makeup, lashes and final setting.",
    price: 35000,
    sale_price: null,
    duration_minutes: 150,
    image_url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1200",
    gallery: [],
    is_featured: true,
    is_active: true
  },
  {
    id: "3",
    title: "Hydrating Facial",
    slug: "hydrating-facial",
    short_description: "Relaxing facial for glow, hydration and skin freshness.",
    description: "Deep cleanse, exfoliation, mask and hydration treatment.",
    price: 6000,
    sale_price: 4999,
    duration_minutes: 75,
    image_url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1200",
    gallery: [],
    is_featured: true,
    is_active: true
  }
];

export const sampleOffers: Offer[] = [
  {
    id: "1",
    title: "Glow Up Package",
    slug: "glow-up-package",
    description: "Facial + blowdry + manicure special package for this month.",
    discount_type: "percentage",
    discount_value: 20,
    image_url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1200",
    starts_at: null,
    ends_at: null,
    show_on_homepage: true,
    is_active: true
  }
];
