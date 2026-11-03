import { STORE } from "./config/store.js";
import { CatalogProvider } from "./context/CatalogContext.jsx";
import { BagProvider } from "./context/BagContext.jsx";
import { SheetProvider } from "./context/SheetContext.jsx";
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Benefits from "./components/Benefits/Benefits.jsx";
import About from "./components/About/About.jsx";
import ProductCatalog from "./components/ProductCatalog/ProductCatalog.jsx";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts.jsx";
import Kits from "./components/Kits/Kits.jsx";
import Instagram from "./components/Instagram/Instagram.jsx";
import FAQ from "./components/FAQ/FAQ.jsx";
import FinalCTA from "./components/FinalCTA/FinalCTA.jsx";
import Footer from "./components/Footer/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat/WhatsAppFloat.jsx";
import ProductSheet from "./components/ProductSheet/ProductSheet.jsx";
import BagDrawer from "./components/BagDrawer/BagDrawer.jsx";
import Toast from "./components/Toast/Toast.jsx";

export default function App() {
  return (
    <CatalogProvider>
      <SheetProvider>
        <BagProvider>
          <a href="#catalogo" className="skip-link">
            Pular para o catálogo
          </a>
          <Header />
          <main>
            <Hero />
            <Benefits />
            <About />
            <ProductCatalog />
            <FeaturedProducts />
            <Kits />
            <Instagram />
            <FAQ />
            <FinalCTA />
          </main>
          <Footer />
          <WhatsAppFloat />
          <ProductSheet />
          {STORE.ENABLE_BAG && <BagDrawer />}
          {STORE.ENABLE_BAG && <Toast />}
        </BagProvider>
      </SheetProvider>
    </CatalogProvider>
  );
}
