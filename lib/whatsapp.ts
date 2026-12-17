import type { Car } from "@/types/car";
import { siteConfig } from "@/src/config/siteConfig";
import { formatRWF } from "@/lib/format";

const base = `https://wa.me/${siteConfig.whatsappNumber}`;

export function generalWhatsAppLink(message = `Hello ${siteConfig.dealershipName}, I'd like some help finding a car.`) {
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function carInquiryLink(car: Car) {
  const message =
    `Hello ${siteConfig.dealershipName}, I'm interested in the ${car.year} ${car.make} ${car.model} ` +
    `listed at ${formatRWF(car.priceRWF)}. Is it still available?`;
  return `${base}?text=${encodeURIComponent(message)}`;
}
