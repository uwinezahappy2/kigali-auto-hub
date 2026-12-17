"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Fuel, Gauge, MessageCircle, Phone, Settings2, X } from "lucide-react";
import type { Car } from "@/types/car";
import { formatKm, formatRWF } from "@/lib/format";
import { carInquiryLink } from "@/lib/whatsapp";
import { siteConfig, telHref } from "@/src/config/siteConfig";
import CarImage from "@/components/CarImage";

interface Props {
  car: Car;
  onClose: () => void;
}

export default function CarModal({ car, onClose }: Props) {
  const [active, setActive] = useState(0);
  const photoCount = car.images.length || 4;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const specs: [string, string][] = [
    ["Year", String(car.year)],
    ["Body type", car.bodyType],
    ["Mileage", formatKm(car.mileageKm)],
    ["Fuel", car.fuelType],
    ["Transmission", car.transmission],
    ["Engine", car.engine],
    ["Drivetrain", car.drivetrain],
    ["Colour", car.color],
    ["Seats", String(car.seats)],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy/70 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${car.year} ${car.make} ${car.model} details`}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-navy shadow hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid flex-1 overflow-y-auto md:grid-cols-2">
          {/* Gallery */}
          <div className="bg-slate-100 p-3 sm:p-4">
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              <CarImage car={car} index={active} />
            </div>
            {photoCount > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {Array.from({ length: photoCount }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={active === i}
                    className={`aspect-[4/3] overflow-hidden rounded-lg border-2 transition-colors ${
                      active === i ? "border-brand" : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <CarImage car={car} index={i} showLabel={false} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-5 sm:p-6">
            {car.badge && (
              <span className="mb-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {car.badge}
              </span>
            )}
            <h2 className="text-2xl font-bold text-navy">
              {car.year} {car.make} {car.model}
            </h2>
            <p className="mt-1 text-3xl font-extrabold text-navy">{formatRWF(car.priceRWF)}</p>

            <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5"><Gauge className="h-4 w-4 text-slate-400" aria-hidden />{formatKm(car.mileageKm)}</span>
              <span className="inline-flex items-center gap-1.5"><Fuel className="h-4 w-4 text-slate-400" aria-hidden />{car.fuelType}</span>
              <span className="inline-flex items-center gap-1.5"><Settings2 className="h-4 w-4 text-slate-400" aria-hidden />{car.transmission}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">{car.description}</p>

            <h3 className="mt-5 text-sm font-semibold text-navy">Specifications</h3>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {specs.map(([k, v]) => (
                <div key={k} className="border-b border-slate-100 pb-1.5">
                  <dt className="text-xs text-slate-500">{k}</dt>
                  <dd className="font-medium text-slate-800">{v}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-5 text-sm font-semibold text-navy">Features</h3>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
              {car.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <a
                href={carInquiryLink(car)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Inquire on WhatsApp
              </a>
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
