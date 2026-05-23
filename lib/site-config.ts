export const siteConfig = {
  name: "Lumière Clinic",
  shortName: "Lumière",
  tagline: "Premium Dentistry & Aesthetic Care",
  description:
    "Lumière Clinic delivers world-class advanced dentistry and aesthetic medicine in a discreet, luxurious environment. Board-certified specialists, cutting-edge technology, results that radiate.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lumiereclinic.com",
  ogImage: "/images/og-image.svg",
  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+1 (555) 123-4567",
    phoneRaw: "+15551234567",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15551234567",
    email: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "hello@lumiereclinic.com",
    emergency: "+1 (555) 911-0911",
    address: {
      street: "1280 Avenue of the Arts",
      city: "Beverly Hills",
      state: "CA",
      zip: "90210",
      country: "USA",
      full: "1280 Avenue of the Arts, Beverly Hills, CA 90210",
    },
    hours: [
      { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
      { day: "Saturday", time: "10:00 AM – 4:00 PM" },
      { day: "Sunday", time: "Closed" },
    ],
  },
  social: {
    instagram: "https://instagram.com/lumiereclinic",
    facebook: "https://facebook.com/lumiereclinic",
    linkedin: "https://linkedin.com/company/lumiereclinic",
    youtube: "https://youtube.com/@lumiereclinic",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "Advanced Dentistry", href: "/services/dentistry" },
        { label: "Aesthetic Medicine", href: "/services/aesthetic" },
      ],
    },
    { label: "Doctors", href: "/doctors" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reviews", href: "/testimonials" },
    { label: "Journal", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
