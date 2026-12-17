/**
 * Central brand settings. Edit this file to rebrand the whole site
 * (navbar, car cards' WhatsApp inquiries, Sell Your Car CTA, footer, page title).
 */
export const siteConfig = {
  dealershipName: "Kigali Auto Hub",
  /** International format, digits only: no "+", spaces or dashes (required by wa.me links). */
  whatsappNumber: "250784783779",
  displayPhone: "+250 784783779",
  location: "KG 11 Ave, Kigali, Rwanda",

  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "9:00 AM – 5:00 PM" },
    { days: "Sunday", time: "By appointment" },
  ],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
} as const;

/** "+250 784783779" -> "+250784783779" for tel: links. */
export const telHref = `tel:${siteConfig.displayPhone.replace(/\s/g, "")}`;
