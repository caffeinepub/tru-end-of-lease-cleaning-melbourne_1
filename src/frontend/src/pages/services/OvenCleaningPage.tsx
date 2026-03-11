import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

export default function OvenCleaningPage() {
  return (
    <>
      <Helmet>
        <title>
          Oven Cleaning Melbourne | Deep Oven Clean for Bond | Tru Cleaning
        </title>
        <meta
          name="description"
          content="Professional deep oven cleaning Melbourne from $60. Non-toxic products, racks, tray, glass door. Same-day available. 100% bond back guarantee. Call 0488 841 883."
        />
        <meta
          name="keywords"
          content="oven cleaning Melbourne, deep oven clean Melbourne, bond oven cleaning, professional oven cleaning Melbourne"
        />
        <meta
          property="og:title"
          content="Oven Cleaning Melbourne | Tru End of Lease Cleaning"
        />
        <meta
          property="og:description"
          content="Professional deep oven cleaning Melbourne. From $60. Non-toxic, same-day available."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/oven-cleaning.dim_800x500.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services/oven-cleaning"
        />
      </Helmet>

      <section className="relative py-20 overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/oven-cleaning.dim_800x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Oven Cleaning Melbourne
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto mb-8">
            Professional deep oven cleaning from $60. We remove baked-on grease
            and carbon using safe, non-toxic products. Same-day bookings
            available.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="oven.quote.button"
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
                data-ocid="oven.whatsapp.button"
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white font-bold"
              >
                <SiWhatsapp className="mr-2 h-5 w-5" /> WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <img
              src="/assets/generated/oven-cleaning.dim_800x500.jpg"
              alt="Deep oven cleaning service Melbourne"
              className="rounded-2xl shadow-card w-full aspect-video object-cover"
            />
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Professional Oven Cleaning in Melbourne
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The oven is often the single most neglected item in a rental
                property. Years of cooking builds up layers of baked-on grease,
                carbonised food residue, and tough stains on the oven walls,
                racks, tray, and door glass that are almost impossible to remove
                with standard cleaning products. During end of lease
                inspections, property managers open the oven door first. A dirty
                oven is an immediate red flag.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our professional oven cleaners use specialist non-toxic,
                biodegradable degreaser products that break down carbonised
                grease without harsh caustic chemicals. We soak the oven racks
                and tray in our cleaning solution, apply degreaser to all oven
                surfaces, and then systematically clean every part of the oven
                until it looks genuinely clean and fresh.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground">
                Our Oven Cleaning Process
              </h2>
              <ol className="space-y-3 text-sm text-muted-foreground">
                {[
                  [
                    "Remove and soak racks and tray",
                    "We remove all removable oven parts and soak them in our specialised cleaning solution to loosen baked-on grease.",
                  ],
                  [
                    "Apply degreaser inside oven",
                    "We coat all interior oven surfaces with professional degreaser and leave it to work into the grease.",
                  ],
                  [
                    "Scrub interior walls and base",
                    "We use professional-grade scrapers and cleaning pads to remove carbonised residue from all interior surfaces.",
                  ],
                  [
                    "Clean oven door glass",
                    "The door glass gets a thorough clean inside and out, including between the glass panes where possible.",
                  ],
                  [
                    "Clean and replace racks and tray",
                    "After soaking, we scrub the racks and tray clean, rinse, and replace.",
                  ],
                  [
                    "Polish exterior",
                    "The exterior of the oven including knobs, control panel, and door exterior gets polished to a clean finish.",
                  ],
                ].map(([step, desc]) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-bold text-primary flex-shrink-0 text-xs pt-0.5">
                      {step}:
                    </span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ol>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Non-Toxic, Safe Products
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We only use non-toxic, biodegradable degreaser products that are
                safe for your family, pets, and the environment. Our products
                don't contain harsh caustic chemicals like sodium hydroxide
                (lye) that can damage oven surfaces and pose health risks.
                They're just as effective but much safer to use.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Oven Cleaning Pricing
              </h2>
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                {[
                  ["Standard oven clean", "From $60"],
                  ["Double oven", "From $100"],
                  ["Oven + stovetop", "From $80"],
                  ["Oven + stovetop + rangehood", "From $120"],
                  ["Included in full bond clean package", "\u2713 Included"],
                ].map(([size, price]) => (
                  <div key={size} className="flex justify-between text-sm">
                    <span className="text-foreground">{size}</span>
                    <span className="font-semibold text-primary">{price}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {[
                  "Same-day bookings available",
                  "Non-toxic, biodegradable products",
                  "Racks, tray, door glass all cleaned",
                  "Stovetop included in most packages",
                  "100% bond back guarantee",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button
                  data-ocid="oven.book.button"
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Book Oven Cleaning <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
