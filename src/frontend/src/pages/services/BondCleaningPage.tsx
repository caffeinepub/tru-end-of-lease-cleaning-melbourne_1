import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

export default function BondCleaningPage() {
  return (
    <>
      <Helmet>
        <title>
          Bond Cleaning Melbourne | 100% Bond Back Guarantee | Tru Cleaning
        </title>
        <meta
          name="description"
          content="Professional bond cleaning Melbourne with 100% bond back guarantee. REIV-compliant checklist, experienced insured cleaners. Book online. Call 0488 841 883."
        />
        <meta
          name="keywords"
          content="bond cleaning Melbourne, bond back cleaning Melbourne, bond clean Melbourne, end of tenancy cleaning Melbourne"
        />
        <meta
          property="og:title"
          content="Bond Cleaning Melbourne | 100% Bond Back Guarantee"
        />
        <meta
          property="og:description"
          content="Professional bond cleaning Melbourne. 100% bond back guarantee. REIV-compliant."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/bond-back-guarantee.dim_800x500.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services/bond-cleaning"
        />
      </Helmet>

      {/* Hero */}
      <section className="relative py-20 overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/bond-back-guarantee.dim_800x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Bond Cleaning Melbourne
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto mb-8">
            100% Bond Back Guarantee on every job. REIV-compliant checklist.
            Experienced, insured cleaners across all Melbourne suburbs.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="bond.quote.button"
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
                data-ocid="bond.whatsapp.button"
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
            <div>
              <img
                src="/assets/generated/bond-back-guarantee.dim_800x500.jpg"
                alt="Bond back guarantee end of lease cleaning Melbourne"
                className="rounded-2xl shadow-card w-full aspect-video object-cover mb-6"
              />
              <div className="bg-primary rounded-2xl p-6 text-white">
                <h3 className="font-display font-bold text-xl mb-3">
                  Our Bond Back Guarantee
                </h3>
                <p className="text-white/85 text-sm leading-relaxed">
                  If your property manager or real estate agent is not 100%
                  satisfied with our clean, we'll come back and re-clean the
                  missed areas completely free of charge. We stand behind our
                  work.
                </p>
              </div>
            </div>
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                What is Bond Cleaning?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Bond cleaning is a comprehensive, professional clean of a rental
                property at the end of a tenancy. It's specifically designed to
                meet the high standards set by real estate agents and landlords
                for the exit condition report. The goal is simple: make the
                property look exactly like it did when you first moved in, so
                you get your full bond (security deposit) back.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                In Victoria, bonds are typically 4 weeks' rent, which can amount
                to thousands of dollars. That's a lot of money to potentially
                lose over a cleaning dispute. Hiring professional bond cleaners
                is the safest and most cost-effective way to protect your bond.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground">
                Why Bond Cleaning is Important
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Property managers use a detailed exit condition report to
                compare the property's current condition against its condition
                when you moved in. They check every room, every surface, every
                appliance. Even small things like dusty blinds, fingerprints on
                light switches, or a greasy oven can lead to a cleaning dispute
                and bond deductions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our REIV-compliant bond cleaning checklist covers all 150+ items
                that real estate agents check. We make sure nothing gets missed
                so you pass your final inspection on the first try.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground">
                What's Included in Our Bond Clean?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Full kitchen clean including oven",
                  "All bathroom and toilet areas",
                  "All bedrooms and living areas",
                  "Windows, tracks and sills inside",
                  "Skirting boards and light switches",
                  "Inside all cupboards and wardrobes",
                  "Laundry area and appliances",
                  "Walls spot-cleaned for marks",
                  "All floors vacuumed and mopped",
                  "Ceiling fans and light fittings",
                  "Balconies and outdoor areas",
                  "Garage sweep (if applicable)",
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
                Why Choose Tru End of Lease Cleaning?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We've helped hundreds of Melbourne renters get their full bond
                back. Our cleaners are experienced, trained, and fully insured.
                We use the REIV-compliant checklist that matches what your real
                estate agent uses. And with our bond back guarantee, you can
                book with complete confidence.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Bond Cleaning Prices Melbourne
              </h2>
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                {[
                  ["1-bedroom apartment", "From $250"],
                  ["2-bedroom apartment", "From $320"],
                  ["3-bedroom house", "From $420"],
                  ["4-bedroom+ house", "From $550"],
                ].map(([size, price]) => (
                  <div key={size} className="flex justify-between text-sm">
                    <span className="text-foreground">{size}</span>
                    <span className="font-semibold text-primary">{price}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/contact">
                  <Button
                    data-ocid="bond.book.button"
                    className="bg-primary text-primary-foreground hover:opacity-90"
                  >
                    Book Your Bond Clean{" "}
                    <ChevronRight className="ml-1 h-4 w-4" />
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
