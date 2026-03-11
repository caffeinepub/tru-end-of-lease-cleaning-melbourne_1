import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Tru End of Lease Cleaning Melbourne | Locally Owned</title>
        <meta
          name="description"
          content="About Tru End of Lease Cleaning Melbourne. Locally owned, trained and insured cleaners, REIV-compliant, eco-friendly. Melbourne's most trusted bond cleaning company."
        />
        <meta
          name="keywords"
          content="about Tru End of Lease Cleaning Melbourne, bond cleaning company Melbourne, local cleaning company Melbourne"
        />
        <meta
          property="og:title"
          content="About Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Locally owned Melbourne cleaning company. Trained, insured cleaners. REIV-compliant. 100% bond back guarantee."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/cleaning-checklist.dim_800x500.jpg"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/about"
        />
      </Helmet>

      {/* Hero */}
      <section className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            About Tru End of Lease Cleaning
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Melbourne's locally owned and operated end of lease cleaning
            company. We help renters get their full bond back, every time.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/assets/generated/cleaning-checklist.dim_800x500.jpg"
                alt="End of lease cleaning checklist Melbourne - Tru End of Lease Cleaning"
                className="rounded-2xl shadow-card w-full aspect-video object-cover"
              />
            </div>
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Our Story
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Tru End of Lease Cleaning started right here in Melbourne. As
                long-time Melbourne residents ourselves, we knew how stressful
                moving out of a rental property could be. We saw too many
                friends and family members lose hundreds of dollars from their
                bond over cleaning disputes — disputes that should never have
                happened.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We built Tru End of Lease Cleaning on a simple idea: give
                Melbourne renters a cleaning service they can actually trust.
                One that shows up on time, works to a proper professional
                standard, and stands behind its work with a genuine money-back
                guarantee.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we've helped over 500 Melbourne renters get their full
                bond back. Our team of trained, insured cleaners covers all
                Melbourne suburbs. We follow the REIV-compliant cleaning
                checklist that real estate agents use, so we know exactly what
                needs to be cleaned and how.
              </p>

              <h2 className="text-2xl font-display font-bold text-foreground pt-2">
                Our Values
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Reliability",
                    desc: "We show up on time, every time. If something changes, we communicate early and clearly. No surprises, no excuses.",
                  },
                  {
                    title: "Quality",
                    desc: "We don't cut corners. Our REIV-compliant checklist means every single item gets cleaned, not just the obvious ones. We do it right the first time.",
                  },
                  {
                    title: "Affordability",
                    desc: "We offer fair, upfront pricing with no hidden costs. You'll know exactly what you're paying before we arrive.",
                  },
                ].map((v) => (
                  <div key={v.title} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-foreground">{v.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team / Why Us */}
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 text-center">
              Why Melbourne Renters Choose Us
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Trained Cleaners",
                  desc: "All our cleaners complete a thorough training programme before they work on any property.",
                },
                {
                  title: "Fully Insured",
                  desc: "We carry full public liability insurance so you're protected if anything goes wrong.",
                },
                {
                  title: "REIV Compliant",
                  desc: "We use the same checklist that real estate agents use for exit condition reports.",
                },
                {
                  title: "Eco-Friendly",
                  desc: "Our cleaning products are biodegradable and safe for families and pets.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-secondary rounded-xl p-5 border border-border"
                >
                  <h3 className="font-display font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="/contact">
              <Button
                data-ocid="about.contact.button"
                size="lg"
                className="bg-primary text-primary-foreground hover:opacity-90 font-bold px-10"
              >
                Get a Free Quote Today
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
