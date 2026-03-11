import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

export default function EndOfLeasePage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Melbourne | From $250 | Tru Cleaning
        </title>
        <meta
          name="description"
          content="Professional end of lease cleaning Melbourne from $250. REIV-compliant checklist, 100% bond back guarantee. Book same-day. All suburbs covered. Call 0488 841 883."
        />
        <meta
          name="keywords"
          content="end of lease cleaning Melbourne, exit cleaning Melbourne, vacate cleaning Melbourne, move out cleaning Melbourne"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Melbourne | From $250 | Tru Cleaning"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Melbourne. Bond back guarantee. Book online today."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/hero-cleaning-team.dim_1200x600.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services/end-of-lease-cleaning"
        />
      </Helmet>

      {/* Hero */}
      <section className="relative py-20 overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-cleaning-team.dim_1200x600.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            End of Lease Cleaning Melbourne
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto mb-8">
            We clean your rental property from top to bottom so you get your
            full bond back. Professional, reliable, and guaranteed.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="eol.quote.button"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold"
              >
                Get a Free Quote
              </Button>
            </Link>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                data-ocid="eol.whatsapp.button"
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white font-bold"
              >
                <SiWhatsapp className="mr-2 h-5 w-5" /> WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <img
                src="/assets/generated/hero-cleaning-team.dim_1200x600.jpg"
                alt="Professional end of lease cleaning team Melbourne - Tru End of Lease Cleaning"
                className="rounded-2xl shadow-card w-full aspect-video object-cover mb-6"
              />
              <img
                src="/assets/generated/cleaning-checklist.dim_800x500.jpg"
                alt="End of lease cleaning checklist Melbourne - Tru End of Lease Cleaning"
                className="rounded-2xl shadow-card w-full aspect-video object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                What is End of Lease Cleaning?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                End of lease cleaning (also called exit cleaning or vacate
                cleaning) is a thorough, professional clean of your rental
                property when you move out. It covers every single room and
                surface in the property — from the kitchen and bathrooms to the
                bedrooms, living areas, windows, and floors.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When you rent a home in Victoria, you agree to return it in the
                same clean condition as when you moved in. If your property
                manager finds the property is not clean enough during the exit
                inspection, they can use your bond (security deposit) to pay for
                professional cleaning. That's why a proper end of lease clean is
                so important.
              </p>
              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                What's Included in Our End of Lease Clean?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our REIV-compliant checklist covers every area real estate
                agents check during a final inspection. Here's what we clean:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "All bedrooms and living areas",
                  "Kitchen — inside oven, stovetop, rangehood",
                  "Cupboards and drawers inside and out",
                  "Bathrooms and toilets",
                  "Shower screens and tiles",
                  "All windows inside (tracks and sills)",
                  "Skirting boards and light switches",
                  "Ceiling fans and light fittings",
                  "Laundry and garage (if applicable)",
                  "Floors — vacuumed and mopped",
                  "Walls — spot cleaned for marks",
                  "Blinds and window furnishings",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Why Use Professional End of Lease Cleaners?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Many renters try to do the end of lease clean themselves to save
                money. But without the right equipment, products, and
                experience, it's very easy to miss things that property managers
                notice. A failed inspection means extra stress, re-inspection
                fees, and potential deductions from your bond.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Professional cleaners like Tru End of Lease Cleaning know
                exactly what real estate agents look for. We use
                commercial-grade equipment and cleaning products that get better
                results than supermarket brands. And if your property manager
                finds something we missed, we come back and fix it at no extra
                cost.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                End of Lease Cleaning Pricing
              </h2>
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                {[
                  ["Studio / 1-bedroom apartment", "From $250"],
                  ["2-bedroom apartment", "From $320"],
                  ["3-bedroom house", "From $420"],
                  ["4-bedroom house", "From $520"],
                  ["Carpet steam cleaning", "From $80 per room"],
                ].map(([size, price]) => (
                  <div key={size} className="flex justify-between text-sm">
                    <span className="text-foreground">{size}</span>
                    <span className="font-semibold text-primary">{price}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Areas We Cover
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We provide end of lease cleaning across all Melbourne suburbs,
                including the CBD, South Yarra, St Kilda, Richmond, Fitzroy,
                Carlton, Brunswick, Collingwood, Northcote, Prahran, Windsor,
                Toorak, Hawthorn, Camberwell, Glen Waverley, Box Hill,
                Doncaster, Bundoora, Craigieburn, Werribee, and everywhere in
                between.
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link to="/contact">
                  <Button
                    data-ocid="eol.book.button"
                    className="bg-primary text-primary-foreground hover:opacity-90"
                  >
                    Book Your Clean <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
