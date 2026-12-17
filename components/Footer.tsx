import { Car, Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { siteConfig, telHref } from "@/src/config/siteConfig";

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-navy">
              <Car className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-lg font-bold">{siteConfig.dealershipName}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-slate-400">
            Inspected used cars in Kigali, sold with clear pricing and clean paperwork.
          </p>
          <div className="mt-4 flex gap-3">
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white">Visit us</h3>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />{siteConfig.location}</li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden />
              <a href={telHref} className="hover:text-white">{siteConfig.displayPhone}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-semibold text-white"><Clock className="h-4 w-4 text-brand" aria-hidden />Opening hours</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {siteConfig.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <span>{h.days}</span>
                <span className="text-white">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {siteConfig.dealershipName}. All rights reserved.
      </div>
    </footer>
  );
}
