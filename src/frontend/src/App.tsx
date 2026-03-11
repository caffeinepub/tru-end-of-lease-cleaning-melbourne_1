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
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </HelmetProvider>
  );
}
