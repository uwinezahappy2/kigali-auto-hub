# Kigali Auto Hub: Car Dealership Template

Next.js (App Router) + Tailwind CSS + Lucide React.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Customise
- `src/config/siteConfig.ts`: dealership name, WhatsApp number (digits only, no "+"), display phone, location, hours, social links.
- `data/cars.ts`: the inventory. Each car has `images: [...]` (Unsplash sample photos now). Replace with your own photo URLs; an empty array or a broken URL falls back to a placeholder.
  To use Supabase or Django later, replace the `cars` import in `components/CatalogApp.tsx` with fetched data (same `Car` type in `types/car.ts`).
