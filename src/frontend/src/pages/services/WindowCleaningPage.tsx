import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

export default function WindowCleaningPage() {
  return (
    <>
      <Helmet>
        <title>
          Window Cleaning Melbourne | End of Lease Window Clean | Tru Cleaning
        </title>
        <meta
          name="description"
          content="Professional window cleaning Melbourne for end of lease. Interior and exterior windows, tracks, sills, frames. Streak-free finish. 100% bond back guarantee."
        />
        <meta
          name="keywords"
          content="window cleaning Melbourne, end of lease window cleaning, bond window cleaning Melbourne, streak free window cleaning"
        />
        <meta
          property="og:title"
          content="Window Cleaning Melbourne | Tru End of Lease Cleaning"
        />
        <meta
          property="og:description"
          content="Professional window cleaning for end of lease inspections in Melbourne. Interior and exterior, streak-free results."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/window-cleaning.dim_800x500.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services/window-cleaning"
        />
      </Helmet>

      <section className="relative py-20 overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/window-cleaning.dim_800x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Window Cleaning Melbourne
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto mb-8">
            Crystal-clear windows for your end of lease inspection. We clean
            interior and exterior glass, tracks, sills, and frames with a
            streak-free guarantee.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="window.quote.button"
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
                data-ocid="window.whatsapp.button"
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
              src="/assets/generated/window-cleaning.dim_800x500.jpg"
              alt="Crystal clear window cleaning service Melbourne"
              className="rounded-2xl shadow-card w-full aspect-video object-cover"
            />
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Professional Window Cleaning for End of Lease
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Clean windows make a huge visual impact during an end of lease
                inspection. Dirty, smudgy, or streaky windows are immediately
                obvious to property managers and can quickly become a reason to
                withhold part of your bond. Over the course of a tenancy,
                windows accumulate dust, grime, fingerprints, and water spots
                that regular cleaning with household products doesn't fully
                remove.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our window cleaning team uses professional equipment, including
                squeegees, microfibre cloths, and streak-free cleaning solutions
                to achieve a crystal-clear result on every pane of glass in your
                home. We clean both interior and exterior windows, as well as
                the window tracks, sills, and frames.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground">
                What We Clean
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "Interior window glass",
                  "Exterior window glass",
                  "Window tracks (dirt & grime removed)",
                  "Window sills",
                  "Window frames",
                  "Sliding door glass",
                  "Sliding door tracks",
                  "Fly screen cleaning",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Why Window Tracks Matter
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Window tracks are one of the most commonly missed areas in a DIY
                end of lease clean. They accumulate a surprising amount of dirt,
                dead insects, and debris over time. Property managers know to
                check them. Our cleaners use small brushes and specialist tools
                to thoroughly clean every window track in your home, ensuring
                this detail doesn't cause you any problems at inspection.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Window Cleaning Pricing
              </h2>
              <div className="bg-secondary rounded-xl p-4 space-y-2">
                {[
                  ["Single window pane (interior)", "From $8"],
                  ["Single window pane (interior + exterior)", "From $15"],
                  ["Sliding door (per panel)", "From $15"],
                  ["Whole apartment (est. 10 panes)", "From $120"],
                  [
                    "Included in full bond clean package",
                    "\u2713 Interior included",
                  ],
                ].map(([size, price]) => (
                  <div key={size} className="flex justify-between text-sm">
                    <span className="text-foreground">{size}</span>
                    <span className="font-semibold text-primary">{price}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button
                  data-ocid="window.book.button"
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Book Window Cleaning <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
