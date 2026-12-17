export type BodyType = "SUV" | "Sedan" | "Pickup" | "Hatchback";
export type Transmission = "Automatic" | "Manual";
export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric";
export type CarBadge = "Featured" | "Just Arrived";

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  priceRWF: number;
  mileageKm: number;
  fuelType: FuelType;
  transmission: Transmission;
  bodyType: BodyType;
  badge?: CarBadge;
  color: string;
  engine: string;
  drivetrain: string;
  seats: number;
  description: string;
  features: string[];
  /** Real photo URLs. Leave empty to show the built-in placeholder. */
  images: string[];
  /** 0-360 hue used for the placeholder image tint. */
  placeholderHue: number;
}

export interface Filters {
  query: string;
  make: string;
  bodyType: string;
  transmission: string;
  maxPrice: number | null;
}
