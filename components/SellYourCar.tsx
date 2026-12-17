import { MessageCircle } from "lucide-react";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/src/config/siteConfig";

export default function SellYourCar() {
  const link = generalWhatsAppLink(
    `Hello ${siteConfig.dealershipName}, I'd like to sell my car. Here are the details:\nMake & model:\nYear:\nMileage:`
  );

  return (
    <section id="sell" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold sm:text-3xl">Want to sell your car?</h2>
            <p className="mt-2 text-slate-300">
              Send us the make, model, year and mileage on WhatsApp. We will reply with a fair offer or list it for you.
            </p>
          </div>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-navy transition-colors hover:bg-emerald-400"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            Get an offer on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
