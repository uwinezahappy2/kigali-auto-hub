"use client";

import { useCallback, useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { cars } from "@/data/cars";
import type { Car, Filters } from "@/types/car";
import { DEFAULT_FILTERS, filterCars } from "@/lib/filters";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import CarCard from "@/components/CarCard";
import CarModal from "@/components/CarModal";

/** Owns filter + modal state so the hero search and inventory grid stay in sync. */
export default function CatalogApp() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selected, setSelected] = useState<Car | null>(null);

  const makes = useMemo(() => Array.from(new Set(cars.map((c) => c.make))).sort(), []);
  const results = useMemo(() => filterCars(cars, filters), [filters]);

  const patch = useCallback((p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p })), []);
  const reset = useCallback(() => setFilters(DEFAULT_FILTERS), []);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <Hero onSearch={patch} />

      <section id="inventory" className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">Available cars</h2>
              <p className="mt-1 text-sm text-slate-500" aria-live="polite">
                Showing {results.length} of {cars.length} cars
              </p>
            </div>
          </div>

          <FilterBar filters={filters} makes={makes} onChange={patch} onReset={reset} />

          {results.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((car) => (
                <CarCard key={car.id} car={car} onView={setSelected} />
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center">
              <SearchX className="h-10 w-10 text-slate-400" aria-hidden />
              <h3 className="mt-3 text-lg font-semibold text-navy">No cars match those filters</h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                Try a higher price or a different body type, or reset the filters to see everything in stock.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-4 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {selected && <CarModal car={selected} onClose={close} />}
    </>
  );
}
