import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const services = [
  {
    name: "End of Lease Cleaning",
    href: "/services/end-of-lease-cleaning",
    img: "/assets/generated/hero-cleaning-team.dim_1200x600.jpg",
    alt: "Professional end of lease cleaning team Melbourne - Tru End of Lease Cleaning",
    desc: "Our flagship service covers every inch of your rental property. We clean all rooms, surfaces, appliances, windows, and floors to real estate inspection standard. Our REIV-compliant checklist means nothing gets missed.",
    from: "$250",
    features: [
      "All rooms cleaned",
      "REIV-compliant checklist",
      "Bond back guarantee",
      "Includes oven & rangehood",
    ],
  },
  {
    name: "Bond Cleaning",
    href: "/services/bond-cleaning",
    img: "/assets/generated/bond-back-guarantee.dim_800x500.jpg",
    alt: "Bond back guarantee end of lease cleaning Melbourne",
    desc: "Bond cleaning is a full, deep clean of your rental property designed to get your security deposit back in full. We follow the real estate agent's requirements exactly and guarantee our work.",
    from: "$250",
    features: [
      "Full property deep clean",
      "100% bond back guarantee",
      "Re-clean if needed",
      "Receipt provided",
    ],
  },
  {
    name: "Carpet Steam Cleaning",
    href: "/services/carpet-cleaning",
    img: "/assets/generated/carpet-cleaning.dim_800x500.jpg",
    alt: "Professional carpet steam cleaning Melbourne",
    desc: "We use commercial hot water extraction equipment to deep clean your carpets, remove stains, and eliminate odours. Clean carpets are essential for passing your final inspection.",
    from: "$80/room",
    features: [
      "Hot water extraction",
      "Stain treatment",
      "Odour removal",
      "Fast drying",
    ],
  },
  {
    name: "Kitchen Deep Clean",
    href: "/services/kitchen-cleaning",
    img: "/assets/generated/kitchen-cleaning.dim_800x500.jpg",
    alt: "Spotless kitchen after end of lease cleaning Melbourne",
    desc: "Kitchens are one of the most scrutinised areas during an end of lease inspection. We clean inside and out of all appliances, degrease surfaces, scrub tiles, and polish everything to a sparkling finish.",
    from: "$80",
    features: [
      "Oven deep clean",
      "Rangehood degreased",
      "Inside all cupboards",
      "Benchtops polished",
    ],
  },
  {
    name: "Bathroom Cleaning",
    href: "/services/bathroom-cleaning",
    img: "/assets/generated/bathroom-cleaning.dim_800x500.jpg",
    alt: "Sparkling clean bathroom after bond cleaning Melbourne",
    desc: "Our bathroom specialists tackle soap scum, limescale, mould, and grime on every surface. We leave your bathrooms spotless — tiles, grout, screens, mirrors, and fixtures all shining.",
    from: "$60",
    features: [
      "Grout scrubbing",
      "Mould removal",
      "Limescale treatment",
      "Mirrors polished",
    ],
  },
  {
    name: "Window Cleaning",
    href: "/services/window-cleaning",
    img: "/assets/generated/window-cleaning.dim_800x500.jpg",
    alt: "Crystal clear window cleaning service Melbourne",
    desc: "Crystal-clear windows make a huge difference at inspection time. We clean inside and outside glass panels, window tracks, sills, and frames — leaving a streak-free, spotless result.",
    from: "$8/pane",
    features: [
      "Interior & exterior",
      "Tracks & sills",
      "Frames cleaned",
      "Streak-free finish",
    ],
  },
  {
    name: "Oven Cleaning",
    href: "/services/oven-cleaning",
    img: "/assets/generated/oven-cleaning.dim_800x500.jpg",
    alt: "Deep oven cleaning service Melbourne",
    desc: "Ovens are often the most neglected appliance at inspection. We use professional non-toxic degreaser products to remove built-up grease and carbon from every part of your oven.",
    from: "$60",
    features: [
      "Oven racks cleaned",
      "Door glass polished",
      "Non-toxic products",
      "Same-day available",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>
          All Cleaning Services Melbourne | Tru End of Lease Cleaning
        </title>
        <meta
          name="description"
          content="Complete end of lease cleaning services in Melbourne. Bond cleaning, carpet steam cleaning, oven cleaning, window cleaning and more. 100% bond back guarantee."
        />
        <meta
          name="keywords"
          content="end of lease cleaning services Melbourne, bond cleaning services, carpet cleaning Melbourne, oven cleaning Melbourne"
        />
        <meta
          property="og:title"
          content="All Cleaning Services Melbourne | Tru End of Lease Cleaning"
        />
        <meta
          property="og:description"
          content="Complete end of lease and bond cleaning services in Melbourne. 100% bond back guarantee."
        />
        <meta property="og:type" content="website" />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/services"
        />
      </Helmet>

      {/* Hero */}
      <section className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Our Cleaning Services
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            We offer a complete range of end of lease and bond cleaning services
            across all Melbourne suburbs. Every service is backed by our 100%
            bond back guarantee.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="space-y-12">
            {services.map((service, i) => (
              <div
                key={service.href}
                data-ocid={`services.item.${i + 1}`}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <img
                    src={service.img}
                    alt={service.alt}
                    className="w-full rounded-2xl shadow-card aspect-video object-cover"
                  />
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <div className="inline-block bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full mb-4">
                    From {service.from}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
                    {service.name}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-5">
                    {service.desc}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={service.href}>
                    <Button
                      data-ocid={`services.item.${i + 1}.button`}
                      className="bg-primary text-primary-foreground hover:opacity-90"
                    >
                      Learn More & Book
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
