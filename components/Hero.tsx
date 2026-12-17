"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { Filters } from "@/types/car";
import { ALL, BODY_TYPES, PRICE_OPTIONS } from "@/lib/filters";

interface Props {
  onSearch: (patch: Partial<Filters>) => void;
}

const fieldClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export default function Hero({ onSearch }: Props) {
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [bodyType, setBodyType] = useState<string>(ALL);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSearch({ query, bodyType, maxPrice: maxPrice === "" ? null : Number(maxPrice) });
    document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="bg-navy pb-14 pt-12 text-white sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Find Your Next Reliable Ride
        </h1>
        <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
          Inspected cars with clear RWF prices, honest mileage and fast answers on WhatsApp. Pick a car, message us, and
          book a test drive in Kigali.
        </p>

        <form
          onSubmit={submit}
          className="mt-8 grid gap-3 rounded-2xl bg-white p-3 shadow-xl sm:grid-cols-2 sm:p-4 lg:grid-cols-[2fr_1.2fr_1.2fr_auto]"
          role="search"
          aria-label="Search cars"
        >
          <div>
            <label htmlFor="hero-query" className="sr-only">Make or model</label>
            <input
              id="hero-query"
              type="text"
              placeholder="Make or model, e.g. RAV4"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="hero-price" className="sr-only">Max price</label>
            <select id="hero-price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={fieldClass}>
              {PRICE_OPTIONS.map((p) => (
                <option key={p.label} value={p.value ?? ""}>{p.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="hero-body" className="sr-only">Body type</label>
            <select id="hero-body" value={bodyType} onChange={(e) => setBodyType(e.target.value)} className={fieldClass}>
              <option value={ALL}>All body types</option>
              {BODY_TYPES.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:col-span-2 lg:col-span-1"
          >
            <Search className="h-4 w-4" aria-hidden />
            Search cars
          </button>
        </form>
      </div>
    </section>
  );
}
