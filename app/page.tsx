import Navbar from "@/components/Navbar";
import CatalogApp from "@/components/CatalogApp";
import TrustStrip from "@/components/TrustStrip";
import SellYourCar from "@/components/SellYourCar";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <CatalogApp />
        <TrustStrip />
        <SellYourCar />
      </main>
      <Footer />
    </>
  );
}
