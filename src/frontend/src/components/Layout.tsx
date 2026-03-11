import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { Link, Outlet, useLocation } from "react-router-dom";

const services = [
  { name: "End of Lease Cleaning", href: "/services/end-of-lease-cleaning" },
  { name: "Bond Cleaning", href: "/services/bond-cleaning" },
  { name: "Carpet Cleaning", href: "/services/carpet-cleaning" },
  { name: "Kitchen Deep Clean", href: "/services/kitchen-cleaning" },
  { name: "Bathroom Cleaning", href: "/services/bathroom-cleaning" },
  { name: "Window Cleaning", href: "/services/window-cleaning" },
  { name: "Oven Cleaning", href: "/services/oven-cleaning" },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              data-ocid="nav.link"
              className="flex items-center gap-2 flex-shrink-0"
            >
              <img
                src="/assets/generated/tru-cleaning-logo-transparent.dim_400x120.png"
                alt="Tru End of Lease Cleaning Melbourne logo"
                className="h-10 w-auto"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                to="/"
                data-ocid="nav.home.link"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive("/")
                    ? "text-primary bg-secondary"
                    : "text-foreground hover:text-primary hover:bg-secondary"
                }`}
              >
                Home
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  data-ocid="nav.services.toggle"
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    location.pathname.startsWith("/services")
                      ? "text-primary bg-secondary"
                      : "text-foreground hover:text-primary hover:bg-secondary"
                  }`}
                >
                  Services <ChevronDown className="h-3 w-3" />
                </button>
                {servicesOpen && (
                  <div
                    data-ocid="nav.services.dropdown_menu"
                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-card border border-border py-1 z-50"
                  >
                    <Link
                      to="/services"
                      data-ocid="nav.services.link"
                      className="block px-4 py-2 text-sm text-foreground hover:bg-secondary hover:text-primary font-medium"
                    >
                      All Services
                    </Link>
                    <div className="border-t border-border my-1" />
                    {services.map((s) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-secondary hover:text-primary"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/about"
                data-ocid="nav.about.link"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive("/about")
                    ? "text-primary bg-secondary"
                    : "text-foreground hover:text-primary hover:bg-secondary"
                }`}
              >
                About
              </Link>
              <Link
                to="/contact"
                data-ocid="nav.contact.link"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive("/contact")
                    ? "text-primary bg-secondary"
                    : "text-foreground hover:text-primary hover:bg-secondary"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-2">
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  data-ocid="nav.whatsapp.button"
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white gap-1"
                >
                  <SiWhatsapp className="h-4 w-4" />
                  WhatsApp
                </Button>
              </a>
              <Link to="/contact">
                <Button
                  data-ocid="nav.quote.button"
                  size="sm"
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Get Free Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              data-ocid="nav.mobile.toggle"
              className="md:hidden p-2 rounded-md text-foreground hover:bg-secondary"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="px-4 py-3 space-y-1">
              <Link
                to="/"
                data-ocid="mobile.home.link"
                className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary rounded-md"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/services"
                data-ocid="mobile.services.link"
                className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary rounded-md"
                onClick={() => setMobileOpen(false)}
              >
                All Services
              </Link>
              {services.map((s) => (
                <Link
                  key={s.href}
                  to={s.href}
                  className="block px-6 py-2 text-sm text-muted-foreground hover:bg-secondary rounded-md"
                  onClick={() => setMobileOpen(false)}
                >
                  {s.name}
                </Link>
              ))}
              <Link
                to="/about"
                data-ocid="mobile.about.link"
                className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary rounded-md"
                onClick={() => setMobileOpen(false)}
              >
                About
              </Link>
              <Link
                to="/contact"
                data-ocid="mobile.contact.link"
                className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary rounded-md"
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
              <div className="pt-2 flex gap-2">
                <a
                  href="https://wa.me/61488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    data-ocid="mobile.whatsapp.button"
                    className="w-full bg-green-600 hover:bg-green-700 text-white gap-1"
                    size="sm"
                  >
                    <SiWhatsapp className="h-4 w-4" /> WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <img
                src="/assets/generated/tru-cleaning-logo-transparent.dim_400x120.png"
                alt="Tru End of Lease Cleaning Melbourne logo"
                className="h-10 w-auto mb-4 brightness-0 invert"
              />
              <p className="text-sm opacity-80 leading-relaxed max-w-xs">
                Melbourne's most trusted end of lease cleaning company. We help
                you get your full bond back with our 100% satisfaction
                guarantee.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <a
                  href="https://wa.me/61488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
                >
                  <SiWhatsapp className="h-5 w-5 text-green-400" />
                  <span>0488 841 883</span>
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 opacity-60">
                Our Services
              </h3>
              <ul className="space-y-2">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link
                      to={s.href}
                      className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 opacity-60">
                Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    data-ocid="footer.home.link"
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    data-ocid="footer.contact.link"
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
              <div className="mt-6">
                <h3 className="font-semibold text-sm uppercase tracking-wider mb-3 opacity-60">
                  Service Areas
                </h3>
                <p className="text-sm opacity-80">
                  All Melbourne Suburbs including CBD, South Yarra, St Kilda,
                  Richmond, Fitzroy, Carlton, Brunswick, Collingwood, Northcote
                  & more.
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-60">
              © {new Date().getFullYear()} Tru End of Lease Cleaning Melbourne.
              All rights reserved.
            </p>
            <p className="text-sm opacity-60">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/61488841883"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.button"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-hero transition-all hover:scale-110 flex items-center gap-2"
        aria-label="Chat with us on WhatsApp"
      >
        <SiWhatsapp className="h-6 w-6" />
        <span className="hidden sm:inline text-sm font-semibold pr-1">
          Chat on WhatsApp
        </span>
      </a>

      {/* Phone banner */}
      <div className="fixed bottom-24 right-6 z-40 hidden lg:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-card text-sm font-medium">
        <Phone className="h-4 w-4" />
        <a href="tel:0488841883">0488 841 883</a>
      </div>
    </div>
  );
}
