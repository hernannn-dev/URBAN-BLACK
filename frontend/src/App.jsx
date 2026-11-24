
import { Routes, Route } from "react-router-dom";

import ScrollToSection from "./components/layout/ScrollToSection";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PageTransition from "./components/layout/PageTransition";

import Hero from "./components/home/Hero";
import Categories from "./components/home/Categories";
import FeaturedProducts from "./components/home/FeaturedProducts";

import Hombre from "./pages/Hombre";
import Mujer from "./pages/Mujer";
import Accesorios from "./pages/Accesorios";

function Inicio() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <ScrollToSection />

      <main>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/hombre" element={<Hombre />} />
            <Route path="/mujer" element={<Mujer />} />
            <Route path="/accesorios" element={<Accesorios />} />
            <Route path="*" element={<Inicio />} />
          </Routes>
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
