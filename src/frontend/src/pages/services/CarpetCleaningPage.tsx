import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

export default function CarpetCleaningPage() {
  return (
    <>
      <Helmet>
        <title>
          Carpet Steam Cleaning Melbourne | Professional Carpet Cleaner | Tru
          Cleaning
        </title>
        <meta
          name="description"
          content="Professional carpet steam cleaning Melbourne from $80 per room. Hot water extraction, stain removal, odour treatment. 100% bond back guarantee. Book today."
        />
        <meta
          name="keywords"
          content="carpet steam cleaning Melbourne, carpet cleaning Melbourne, carpet cleaner Melbourne, bond carpet cleaning"
        />
        <meta
          property="og:title"
          content="Carpet Steam Cleaning Melbourne | Tru End of Lease Cleaning"
        />
        <meta
          property="og:description"
          content="Professional carpet steam cleaning Melbourne. From $80 per room. Stain removal, odour treatment. Bond back guarantee."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/carpet-cleaning.dim_800x500.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services/carpet-cleaning"
        />
      </Helmet>

      <section className="relative py-20 overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/carpet-cleaning.dim_800x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Carpet Steam Cleaning Melbourne
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto mb-8">
            Professional hot water extraction carpet cleaning from $80 per room.
            We remove stains, odours, and embedded dirt for a fresher, cleaner
            carpet.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="carpet.quote.button"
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
                data-ocid="carpet.whatsapp.button"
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
              src="/assets/generated/carpet-cleaning.dim_800x500.jpg"
              alt="Professional carpet steam cleaning Melbourne"
              className="rounded-2xl shadow-card w-full aspect-video object-cover"
            />
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Professional Carpet Steam Cleaning in Melbourne
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                When you move out of a rental property, your carpets need to be
                cleaned to a professional standard. Real estate agents often
                require a professional carpet cleaning receipt as proof that the
                carpets have been properly cleaned. Without it, they can deduct
                carpet cleaning costs from your bond.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At Tru End of Lease Cleaning, we use commercial hot water
                extraction (steam cleaning) equipment to deep clean your
                carpets. Hot water extraction is the most effective carpet
                cleaning method — it penetrates deep into the carpet fibres,
                loosens dirt and stains, and extracts almost all the moisture,
                leaving your carpets clean and fresh.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground">
                Our Carpet Cleaning Process
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Here's how we clean your carpets:
              </p>
              <ol className="space-y-3 text-sm text-muted-foreground">
                {[
                  [
                    "Pre-vacuum",
                    "We thoroughly vacuum the carpet to remove loose dirt, dust, and debris.",
                  ],
                  [
                    "Pre-treat stains",
                    "We apply specialist stain treatment products to any visible stains and let them soak in.",
                  ],
                  [
                    "Hot water extraction",
                    "We use commercial steam cleaning equipment to inject hot water and cleaning solution deep into the carpet fibres, then extract it all along with the dissolved dirt.",
                  ],
                  [
                    "Odour treatment",
                    "If needed, we apply deodorising treatment to eliminate pet odours or musty smells.",
                  ],
                  [
                    "Final inspection",
                    "We check the carpet carefully and re-treat any remaining stains.",
                  ],
                ].map(([step, desc]) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-bold text-primary flex-shrink-0">
                      {step}:
                    </span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ol>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Why Carpet Cleaning Matters for Your Bond
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Carpets are one of the most expensive items in a rental property
                to replace. Property managers pay close attention to the
                condition of carpets during exit inspections. Even if the
                carpets look reasonably clean to the eye, embedded dirt,
                allergens, and odours can lead to a cleaning dispute.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Professional steam cleaning removes up to 98% of bacteria and
                99% of allergens from carpets. It's the only method that truly
                deep cleans carpet fibres rather than just cleaning the surface.
                Most real estate agents in Melbourne accept a professional
                carpet cleaning receipt as evidence that the requirement has
                been met.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Carpet Cleaning Prices Melbourne
              </h2>
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                {[
                  ["1 room (up to 15m\u00b2)", "From $80"],
                  ["2 rooms", "From $120"],
                  ["3 rooms", "From $160"],
                  ["Whole house (4+ rooms)", "From $200"],
                  ["Stair carpet (per flight)", "From $50"],
                ].map(([size, price]) => (
                  <div key={size} className="flex justify-between text-sm">
                    <span className="text-foreground">{size}</span>
                    <span className="font-semibold text-primary">{price}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {[
                  "Professional receipt provided for real estate agents",
                  "Commercial hot water extraction equipment",
                  "Stain pre-treatment included",
                  "Deodorising treatment available",
                  "Fast drying — usually 2–4 hours",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button
                  data-ocid="carpet.book.button"
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Book Carpet Cleaning <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
