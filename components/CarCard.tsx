import { Fuel, Gauge, MessageCircle, Settings2 } from "lucide-react";
import type { Car } from "@/types/car";
import { formatKm, formatRWF } from "@/lib/format";
import { carInquiryLink } from "@/lib/whatsapp";
import CarImage from "@/components/CarImage";

interface Props {
  car: Car;
  onView: (car: Car) => void;
}

export default function CarCard({ car, onView }: Props) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[4/3] bg-slate-100">
        <CarImage car={car} index={0} />
        {car.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow ${
              car.badge === "Featured" ? "bg-brand text-navy" : "bg-white text-navy"
            }`}
          >
            {car.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-sm font-medium text-slate-500">{car.year}</p>
        <h3 className="text-xl font-bold text-navy">
          {car.make} {car.model}
        </h3>
        <p className="mt-1 text-2xl font-extrabold text-navy">{formatRWF(car.priceRWF)}</p>

        <ul className="mt-4 grid grid-cols-3 gap-2 text-xs text-slate-600">
          <li className="flex flex-col items-start gap-1 rounded-lg bg-slate-50 p-2">
            <Gauge className="h-4 w-4 text-slate-400" aria-hidden />
            <span className="sr-only">Mileage:</span>
            {formatKm(car.mileageKm)}
          </li>
          <li className="flex flex-col items-start gap-1 rounded-lg bg-slate-50 p-2">
            <Fuel className="h-4 w-4 text-slate-400" aria-hidden />
            <span className="sr-only">Fuel:</span>
            {car.fuelType}
          </li>
          <li className="flex flex-col items-start gap-1 rounded-lg bg-slate-50 p-2">
            <Settings2 className="h-4 w-4 text-slate-400" aria-hidden />
            <span className="sr-only">Transmission:</span>
            {car.transmission}
          </li>
        </ul>

        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onView(car)}
            className="rounded-lg border border-navy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            View Details
          </button>
          <a
            href={carInquiryLink(car)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Inquire on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
