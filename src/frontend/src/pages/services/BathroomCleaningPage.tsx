import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

export default function BathroomCleaningPage() {
  return (
    <>
      <Helmet>
        <title>
          Bathroom Cleaning Melbourne | Bond Clean Bathroom | Tru Cleaning
        </title>
        <meta
          name="description"
          content="Professional bathroom cleaning Melbourne for end of lease. Mould removal, grout scrubbing, limescale treatment, tiles polished. 100% bond back guarantee."
        />
        <meta
          name="keywords"
          content="bathroom cleaning Melbourne, end of lease bathroom clean, mould removal Melbourne, grout cleaning Melbourne"
        />
        <meta
          property="og:title"
          content="Bathroom Cleaning Melbourne | Tru End of Lease Cleaning"
        />
        <meta
          property="og:description"
          content="Professional bathroom cleaning for bond inspections in Melbourne. Mould removal, grout scrubbing, sparkling tiles."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/bathroom-cleaning.dim_800x500.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services/bathroom-cleaning"
        />
      </Helmet>

      <section className="relative py-20 overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/bathroom-cleaning.dim_800x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Bathroom Cleaning Melbourne
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto mb-8">
            Sparkling clean bathrooms for your end of lease inspection. We
            tackle mould, soap scum, limescale, and grime so every surface
            shines.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="bath.quote.button"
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
                data-ocid="bath.whatsapp.button"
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
              src="/assets/generated/bathroom-cleaning.dim_800x500.jpg"
              alt="Sparkling clean bathroom after bond cleaning Melbourne"
              className="rounded-2xl shadow-card w-full aspect-video object-cover"
            />
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Professional Bathroom Cleaning for End of Lease
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Bathrooms get a lot of hard use over the course of a tenancy.
                Soap scum builds up on shower screens and tiles, limescale
                accumulates around taps and showerheads, mould grows in grout
                lines and silicone seals, and toilet bowls develop stains that
                are hard to remove with regular cleaning products. Property
                managers inspect bathrooms very carefully during exit
                inspections.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our bathroom cleaning specialists use professional-grade
                products and equipment to restore your bathrooms to a genuinely
                clean, hygienic, and sparkling condition. We tackle the tough
                jobs that regular cleaning leaves behind, including grout
                scrubbing, mould removal, and limescale treatment.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground">
                What We Clean in Your Bathroom
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Shower screen — soap scum removed",
                  "Shower tiles and grout",
                  "Bathtub inside and outside",
                  "Toilet — bowl, seat, lid, base",
                  "Vanity and basin",
                  "Tapware and showerhead",
                  "Mirror cleaned streak-free",
                  "All tiles and grout lines",
                  "Exhaust fan grille cleaned",
                  "Towel rails and accessories",
                  "Floors mopped",
                  "Silicone mould treated",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Mould Removal and Grout Cleaning
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Mould in bathrooms is one of the most common causes of bond
                disputes in Melbourne. It's especially common in shower grout,
                around bathtub edges, and on silicone sealant. Our cleaners
                apply specialist anti-mould treatment products that kill mould
                at the root and remove the discolouration from grout. We also
                scrub grout lines with dedicated brushes and cleaning solution
                for a genuinely clean result.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Bathroom Cleaning Pricing
              </h2>
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                {[
                  ["Standard bathroom/ensuite", "From $60"],
                  ["Bathroom with separate toilet", "From $80"],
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
                  data-ocid="bath.book.button"
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Book Bathroom Cleaning{" "}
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
