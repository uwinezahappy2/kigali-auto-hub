import { FileCheck2, HandCoins, ShieldCheck } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Verified Inspection",
    text: "Every car passes a multi-point mechanical and body check before it is listed.",
  },
  {
    icon: HandCoins,
    title: "Flexible Financing Support",
    text: "We help you compare bank and SACCO options and prepare your application.",
  },
  {
    icon: FileCheck2,
    title: "Clear Ownership Transfer",
    text: "We handle the paperwork with you so the car is fully in your name, with no surprises.",
  },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-12 sm:py-16" aria-labelledby="why-us">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="why-us" className="text-2xl font-bold text-navy sm:text-3xl">Why buy from us</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {points.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 sm:block">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-brand">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-navy sm:mt-4">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
