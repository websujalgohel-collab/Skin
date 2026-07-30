export const site = {
  name: "Auréa Clinic",
  tagline: "Skin · Hair · Weight · Wellness",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsapp: "919876543210",
  email: "hello@aureaclinic.com",
  address: "12th Floor, Lumina Tower, Banjara Hills Road No. 2, Hyderabad 500034",
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 8:00 PM" },
    { day: "Saturday", time: "9:00 AM – 6:00 PM" },
    { day: "Sunday", time: "10:00 AM – 2:00 PM" },
  ],
  mapEmbed:
    "https://www.google.com/maps?q=Banjara+Hills+Hyderabad&output=embed",
};

export function whatsappLink(message = "Hi! I'd like to know more about your treatments.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Treatments", to: "/treatments" },
  { label: "Doctors", to: "/doctors" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;
