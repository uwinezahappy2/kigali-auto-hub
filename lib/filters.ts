import type { Car, Filters } from "@/types/car";

export const ALL = "All";

export const DEFAULT_FILTERS: Filters = {
  query: "",
  make: ALL,
  bodyType: ALL,
  transmission: ALL,
  maxPrice: null,
};

export const PRICE_OPTIONS = [
  { label: "Any price", value: null },
  { label: "Up to RWF 15M", value: 15_000_000 },
  { label: "Up to RWF 25M", value: 25_000_000 },
  { label: "Up to RWF 35M", value: 35_000_000 },
  { label: "Up to RWF 50M", value: 50_000_000 },
] as const;

export const BODY_TYPES = ["SUV", "Sedan", "Pickup", "Hatchback"] as const;
export const TRANSMISSIONS = ["Automatic", "Manual"] as const;

export function filterCars(list: Car[], f: Filters): Car[] {
  const q = f.query.trim().toLowerCase();
  return list.filter((c) => {
    if (q && !`${c.make} ${c.model} ${c.year}`.toLowerCase().includes(q)) return false;
    if (f.make !== ALL && c.make !== f.make) return false;
    if (f.bodyType !== ALL && c.bodyType !== f.bodyType) return false;
    if (f.transmission !== ALL && c.transmission !== f.transmission) return false;
    if (f.maxPrice !== null && c.priceRWF > f.maxPrice) return false;
    return true;
  });
}
