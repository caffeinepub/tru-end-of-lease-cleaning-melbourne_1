import { Toaster } from "@/components/ui/sonner";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import BathroomCleaningPage from "./pages/services/BathroomCleaningPage";
import BondCleaningPage from "./pages/services/BondCleaningPage";
import CarpetCleaningPage from "./pages/services/CarpetCleaningPage";
import EndOfLeasePage from "./pages/services/EndOfLeasePage";
import KitchenCleaningPage from "./pages/services/KitchenCleaningPage";
import OvenCleaningPage from "./pages/services/OvenCleaningPage";
import WindowCleaningPage from "./pages/services/WindowCleaningPage";
import BoxHillPage from "./pages/suburbs/BoxHillPage";
import BrunswickPage from "./pages/suburbs/BrunswickPage";
import CarltonPage from "./pages/suburbs/CarltonPage";
import DandenongPage from "./pages/suburbs/DandenongPage";
import DocklandsPage from "./pages/suburbs/DoclandsPage";
import FitzroyPage from "./pages/suburbs/FitzroyPage";
import FootscrayPage from "./pages/suburbs/FootscrayPage";
import FrankstonPage from "./pages/suburbs/FrankstonPage";
import HawthornPage from "./pages/suburbs/HawthornPage";
import NorthcotePage from "./pages/suburbs/NorthcotePage";
import PrahranPage from "./pages/suburbs/PrahranPage";
import RichmondPage from "./pages/suburbs/RichmondPage";
import SouthYarraPage from "./pages/suburbs/SouthYarraPage";
import StKildaPage from "./pages/suburbs/StKildaPage";
import ToorakPage from "./pages/suburbs/ToorakPage";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route
              path="services/end-of-lease-cleaning"
              element={<EndOfLeasePage />}
            />
            <Route
              path="services/bond-cleaning"
              element={<BondCleaningPage />}
            />
            <Route
              path="services/carpet-cleaning"
              element={<CarpetCleaningPage />}
            />
            <Route
              path="services/kitchen-cleaning"
              element={<KitchenCleaningPage />}
            />
            <Route
              path="services/bathroom-cleaning"
              element={<BathroomCleaningPage />}
            />
            <Route
              path="services/window-cleaning"
              element={<WindowCleaningPage />}
            />
            <Route
              path="services/oven-cleaning"
              element={<OvenCleaningPage />}
            />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            {/* Suburb Pages */}
            <Route path="suburbs/south-yarra" element={<SouthYarraPage />} />
            <Route path="suburbs/richmond" element={<RichmondPage />} />
            <Route path="suburbs/fitzroy" element={<FitzroyPage />} />
            <Route path="suburbs/st-kilda" element={<StKildaPage />} />
            <Route path="suburbs/northcote" element={<NorthcotePage />} />
            <Route path="suburbs/brunswick" element={<BrunswickPage />} />
            <Route path="suburbs/carlton" element={<CarltonPage />} />
            <Route path="suburbs/prahran" element={<PrahranPage />} />
            <Route path="suburbs/toorak" element={<ToorakPage />} />
            <Route path="suburbs/hawthorn" element={<HawthornPage />} />
            <Route path="suburbs/box-hill" element={<BoxHillPage />} />
            <Route path="suburbs/dandenong" element={<DandenongPage />} />
            <Route path="suburbs/frankston" element={<FrankstonPage />} />
            <Route path="suburbs/footscray" element={<FootscrayPage />} />
            <Route path="suburbs/docklands" element={<DocklandsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </HelmetProvider>
  );
}
