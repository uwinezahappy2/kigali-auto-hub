"use client";

import { RotateCcw } from "lucide-react";
import type { Filters } from "@/types/car";
import { ALL, BODY_TYPES, DEFAULT_FILTERS, PRICE_OPTIONS, TRANSMISSIONS } from "@/lib/filters";

interface Props {
  filters: Filters;
  makes: string[];
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}

const selectClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-slate-500">{label}</label>
      {children}
    </div>
  );
}

export default function FilterBar({ filters, makes, onChange, onReset }: Props) {
  const dirty = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Field id="f-make" label="Make">
          <select id="f-make" className={selectClass} value={filters.make} onChange={(e) => onChange({ make: e.target.value })}>
            <option value={ALL}>All makes</option>
            {makes.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </Field>
        <Field id="f-body" label="Body type">
          <select id="f-body" className={selectClass} value={filters.bodyType} onChange={(e) => onChange({ bodyType: e.target.value })}>
            <option value={ALL}>All body types</option>
            {BODY_TYPES.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </Field>
        <Field id="f-trans" label="Transmission">
          <select id="f-trans" className={selectClass} value={filters.transmission} onChange={(e) => onChange({ transmission: e.target.value })}>
            <option value={ALL}>Any</option>
            {TRANSMISSIONS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="f-price" label="Max price">
          <select
            id="f-price"
            className={selectClass}
            value={filters.maxPrice ?? ""}
            onChange={(e) => onChange({ maxPrice: e.target.value === "" ? null : Number(e.target.value) })}
          >
            {PRICE_OPTIONS.map((p) => <option key={p.label} value={p.value ?? ""}>{p.label}</option>)}
          </select>
        </Field>
        <div className="col-span-2 flex items-end lg:col-span-1">
          <button
            type="button"
            onClick={onReset}
            disabled={!dirty}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Reset filters
          </button>
        </div>
      </div>
    </div>
  );
}
