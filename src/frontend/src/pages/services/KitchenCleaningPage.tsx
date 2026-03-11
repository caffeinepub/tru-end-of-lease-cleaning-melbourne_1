import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

export default function KitchenCleaningPage() {
  return (
    <>
      <Helmet>
        <title>
          Kitchen Deep Cleaning Melbourne | End of Lease Kitchen Clean | Tru
          Cleaning
        </title>
        <meta
          name="description"
          content="Professional kitchen deep cleaning Melbourne for end of lease. Oven, rangehood, benchtops, cupboards, tiles. 100% bond back guarantee. Book today."
        />
        <meta
          name="keywords"
          content="kitchen deep clean Melbourne, end of lease kitchen cleaning, oven cleaning Melbourne, rangehood cleaning Melbourne"
        />
        <meta
          property="og:title"
          content="Kitchen Deep Cleaning Melbourne | Tru End of Lease Cleaning"
        />
        <meta
          property="og:description"
          content="Professional kitchen deep cleaning for end of lease inspections in Melbourne. Oven, rangehood, benchtops and more."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/kitchen-cleaning.dim_800x500.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services/kitchen-cleaning"
        />
      </Helmet>

      <section className="relative py-20 overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/kitchen-cleaning.dim_800x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Kitchen Deep Cleaning Melbourne
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto mb-8">
            We degrease and clean every part of your kitchen to a sparkling
            finish. Oven, rangehood, benchtops, cupboards, tiles, sink —
            everything.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="kitchen.quote.button"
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
                data-ocid="kitchen.whatsapp.button"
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
              src="/assets/generated/kitchen-cleaning.dim_800x500.jpg"
              alt="Spotless kitchen after end of lease cleaning Melbourne"
              className="rounded-2xl shadow-card w-full aspect-video object-cover"
            />
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                End of Lease Kitchen Deep Clean
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The kitchen is usually the most scrutinised room during an end
                of lease inspection. Grease buildup, food residue, and general
                grime in the kitchen are the most common reasons for bond
                deductions. A dirty oven or greasy rangehood can quickly become
                an expensive problem if your landlord calls in a professional
                cleaner at your expense.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our kitchen deep cleaning service covers absolutely everything.
                We don't just wipe the benchtops — we clean inside the oven,
                under the stovetop burners, inside the microwave, inside and
                behind the rangehood filters, inside all cupboards and drawers,
                behind the fridge (if accessible), and every tile on the
                splashback.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground">
                What We Clean in Your Kitchen
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Oven inside and out (racks, tray, glass door)",
                  "Stovetop and burners",
                  "Rangehood filters and surfaces",
                  "Microwave inside and out",
                  "All benchtop surfaces",
                  "Splashback tiles",
                  "Sink, taps and surrounding area",
                  "Inside all cupboards and drawers",
                  "Outside of all cupboard doors",
                  "Dishwasher (inside and out)",
                  "Fridge (inside if emptied)",
                  "Floors mopped",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Products We Use
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We use professional-grade, eco-friendly cleaning products that
                are safe for your family and pets but incredibly effective on
                grease and grime. Our degreaser products cut through years of
                built-up cooking residue in the oven and rangehood without harsh
                chemicals that damage surfaces. All our products are
                biodegradable and compliant with Australian safety standards.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Kitchen Cleaning Pricing
              </h2>
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                {[
                  ["Standard kitchen clean", "From $80"],
                  ["Large kitchen (island bench etc)", "From $120"],
                  ["Oven deep clean (standalone)", "From $60"],
                  ["Included in full bond clean package", "\u2713 Included"],
                ].map(([size, price]) => (
                  <div key={size} className="flex justify-between text-sm">
                    <span className="text-foreground">{size}</span>
                    <span className="font-semibold text-primary">{price}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button
                  data-ocid="kitchen.book.button"
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Book Kitchen Cleaning{" "}
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
