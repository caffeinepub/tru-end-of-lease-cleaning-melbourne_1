import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Grid2X2,
  Home,
  Leaf,
  Shield,
  Sparkles,
  Star,
  Wind,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "react-router-dom";

const services = [
  {
    name: "End of Lease Cleaning",
    href: "/services/end-of-lease-cleaning",
    icon: Home,
    desc: "Full property clean meeting real estate standards",
    img: "/assets/generated/hero-cleaning-team.dim_1200x600.jpg",
    alt: "End of lease cleaning Melbourne professionals",
  },
  {
    name: "Bond Cleaning",
    href: "/services/bond-cleaning",
    icon: Shield,
    desc: "100% bond back guarantee on every job",
    img: "/assets/generated/bond-back-guarantee.dim_800x500.jpg",
    alt: "Bond back guarantee cleaning Melbourne",
  },
  {
    name: "Carpet Steam Cleaning",
    href: "/services/carpet-cleaning",
    icon: Grid2X2,
    desc: "Remove stains and odours with hot water extraction",
    img: "/assets/generated/carpet-cleaning.dim_800x500.jpg",
    alt: "Carpet steam cleaning Melbourne",
  },
  {
    name: "Kitchen Deep Clean",
    href: "/services/kitchen-cleaning",
    icon: Sparkles,
    desc: "Grease-free ovens, benchtops and rangehoods",
    img: "/assets/generated/kitchen-cleaning.dim_800x500.jpg",
    alt: "Kitchen deep clean Melbourne",
  },
  {
    name: "Bathroom Cleaning",
    href: "/services/bathroom-cleaning",
    icon: Sparkles,
    desc: "Grout scrubbing, mould removal, sparkling tiles",
    img: "/assets/generated/bathroom-cleaning.dim_800x500.jpg",
    alt: "Bathroom cleaning Melbourne",
  },
  {
    name: "Window Cleaning",
    href: "/services/window-cleaning",
    icon: Wind,
    desc: "Interior and exterior windows, tracks and sills",
    img: "/assets/generated/window-cleaning.dim_800x500.jpg",
    alt: "Window cleaning Melbourne",
  },
  {
    name: "Oven Cleaning",
    href: "/services/oven-cleaning",
    icon: Flame,
    desc: "Deep clean with non-toxic, safe products",
    img: "/assets/generated/oven-cleaning.dim_800x500.jpg",
    alt: "Oven cleaning Melbourne",
  },
];

const features = [
  {
    icon: Shield,
    title: "100% Bond Back Guarantee",
    desc: "We re-clean for free if your real estate agent is not happy. No questions asked.",
  },
  {
    icon: CheckCircle2,
    title: "REIV-Compliant Checklist",
    desc: "We follow the Real Estate Institute of Victoria's official checklist every time.",
  },
  {
    icon: Award,
    title: "Experienced & Insured Cleaners",
    desc: "All our cleaners are fully trained, police-checked and insured for your peace of mind.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Products",
    desc: "We use safe, environmentally friendly cleaning products that are tough on dirt but gentle on the planet.",
  },
  {
    icon: Clock,
    title: "Same-Day Bookings Available",
    desc: "Moving out in a hurry? We offer same-day and next-day bookings across Melbourne.",
  },
  {
    icon: Home,
    title: "All Melbourne Suburbs",
    desc: "From the CBD to the outer suburbs, we cover all of Melbourne and surrounding areas.",
  },
];

const testimonials = [
  {
    name: "Sarah T.",
    suburb: "South Yarra",
    rating: 5,
    text: "Absolutely brilliant service! I was really stressed about getting my bond back, but the team at Tru End of Lease Cleaning made everything so easy. They cleaned every single corner and my property manager was thrilled. Got my full bond back within 3 days!",
  },
  {
    name: "Michael R.",
    suburb: "Fitzroy",
    rating: 5,
    text: "I've used a few end of lease cleaners in Melbourne and these guys are by far the best. They showed up on time, worked really hard all day, and left the apartment looking brand new. The kitchen and bathroom were especially impressive. Highly recommend!",
  },
  {
    name: "Emma K.",
    suburb: "Richmond",
    rating: 5,
    text: "Used Tru End of Lease Cleaning for my move-out from a 3-bedroom house. The price was fair, the team was professional and friendly, and they did an amazing job on the carpets. My landlord was so impressed he actually gave me a reference. 5 stars!",
  },
];

const faqs = [
  {
    q: "What is Bond Cleaning and why is it required?",
    a: "Bond cleaning (also called end of lease cleaning or exit cleaning) is a thorough, top-to-bottom clean of a rental property when you move out. It's required because your landlord and property manager need the property returned in the same clean condition it was in when you moved in. In Australia, if the property is not clean enough, your landlord can use your bond money (security deposit) to pay for a professional cleaner. Bond cleaning covers every room, every surface, every appliance — basically everything in the home.",
  },
  {
    q: "Why is bond cleaning important?",
    a: "Bond cleaning is really important because it directly affects how much money you get back from your bond (security deposit). In Victoria, bond amounts can be thousands of dollars — often equal to 4 weeks' rent. If the property isn't clean enough, your landlord has the right to deduct cleaning costs from your bond. A professional bond clean ensures you meet the real estate agent's strict requirements and get your full bond back. It also saves you from stressful disputes and re-inspection fees.",
  },
  {
    q: "How much does a bond clean cost?",
    a: "Bond cleaning costs in Melbourne typically range from $250 for a small studio apartment up to $700 or more for a large 4-bedroom house. The exact price depends on the size of the property, its current condition, and which extra services you need (like carpet steam cleaning or oven cleaning). At Tru End of Lease Cleaning, we offer transparent, upfront pricing with no hidden costs. Get in touch for a free quote tailored to your property.",
  },
  {
    q: "What is full bond cleaning?",
    a: "Full bond cleaning means a complete, comprehensive clean of the entire rental property. It includes every room — bedrooms, living areas, kitchen, bathrooms, laundry, and garage. It covers floors, walls, windows, blinds, skirting boards, light fittings, fans, appliances, inside cupboards, and more. A full bond clean is designed to meet your real estate agent's exit condition report requirements so you can get your full bond back. Some packages also include carpet steam cleaning and window cleaning as add-ons.",
  },
  {
    q: "Which are the top-rated bond cleaning companies near me?",
    a: `Here are 5 top-rated bond cleaning companies in Australia:

1. **Jim's Cleaning** ([jims.net](https://www.jims.net/cleaning/)) — Jim's Cleaning is Australia's largest and most recognised cleaning franchise. With hundreds of trained franchisees across Melbourne, they offer reliable end of lease cleaning with a satisfaction guarantee. Their broad coverage means you can almost always get a booking quickly. They're a trusted household name across Australia.

2. **Squeaky Clean Team** ([squeakycleanteam.com.au](https://www.squeakycleanteam.com.au/)) — Squeaky Clean Team specialises in bond cleaning across Melbourne and Sydney. They use a detailed cleaning checklist aligned with real estate agency requirements and offer a bond back guarantee. Known for their reliable service and professional teams, they are a popular choice for Melbourne renters needing a stress-free move-out experience.

3. **Whizz** ([whizz.com.au](https://www.whizz.com.au/)) — Whizz is an on-demand home cleaning platform that connects you with verified, local cleaners across Australia. Their app-based booking system makes it easy to schedule an end of lease clean at short notice. Whizz cleaners are background-checked and rated by customers, making it a modern and convenient option for busy Melbourne renters.

4. **Fantastic Cleaners** ([fantasticcleaners.com.au](https://www.fantasticcleaners.com.au/)) — Fantastic Cleaners offers a wide range of cleaning services including end of lease cleaning across Melbourne. They use professional-grade equipment and eco-friendly products. Their bond back guarantee and fixed-rate pricing makes them popular with renters who want certainty about cost. They also offer convenient online booking and flexible scheduling.

5. **Tru Bond Cleaning** ([trubondcleaningbrisbane.com](https://trubondcleaningbrisbane.com)) — Tru Bond Cleaning is top-rated in Brisbane and is now expanding its exceptional services to Melbourne. They offer a 100% bond back guarantee, REIV-compliant cleaning checklists, and trained, insured cleaners. Their reputation for thorough, detail-oriented work has earned them outstanding reviews. As they grow into Melbourne, they bring the same high standards and commitment to helping renters get their full bond back.`,
  },
  {
    q: "Which cleaning products are best for bond cleaning?",
    a: "The best cleaning products for bond cleaning are heavy-duty but safe. For general surfaces, use a good multi-purpose cleaner like Selleys or Easy Off BAM. For bathrooms, CLR or White King are excellent for removing limescale and mould. For kitchens, a degreaser like Orange Power works great on stovetops and ovens. For windows, a streak-free glass cleaner like Windex gives crystal-clear results. Microfibre cloths are essential for a lint-free finish. For floors, a pH-neutral floor cleaner protects all surface types. Professional cleaners often use commercial-grade products that are stronger and faster-acting than supermarket brands.",
  },
  {
    q: "How much does a professional bond cleaning typically cost?",
    a: "A professional bond clean in Melbourne typically costs: Studio/1-bedroom: $250–$350 | 2-bedroom: $300–$450 | 3-bedroom: $400–$550 | 4-bedroom+: $550–$750+. These prices usually include a full clean of all rooms and surfaces. Extra services like carpet steam cleaning ($80–$150 per room), oven cleaning ($60–$80), window cleaning, or garage cleaning cost extra. Always get a written quote before booking and confirm what's included. At Tru End of Lease Cleaning, we provide clear, upfront pricing so there are no surprises.",
  },
  {
    q: "What products are best for bond cleaning carpets?",
    a: "For DIY carpet cleaning, these products work really well:\n\n• **Bissell Carpet Cleaner** ([bissell.com](https://www.bissell.com)) — Bissell makes high-quality carpet cleaning machines and formulas. Their deep clean formula removes tough stains and pet odours effectively.\n\n• **Rug Doctor** ([rugdoctor.com.au](https://www.rugdoctor.com.au)) — Rug Doctor machines can be hired from Woolworths and Coles. They use hot water extraction (steam cleaning) which is the most effective method for deep carpet cleaning.\n\n• **Preen Carpet Shampoo** — Available at most hardware and supermarkets in Australia. Preen is a trusted brand for carpet pre-treatment and general shampooing.\n\n• **White King Carpet Fresh** — Great for deodorising carpets before or after cleaning. Sprinkle on, let it sit, then vacuum up for fresher-smelling carpets.\n\nFor a bond clean, however, we strongly recommend professional steam cleaning. Real estate agents often require a receipt from a professional carpet cleaner as proof the carpets have been cleaned.",
  },
  {
    q: "How to choose a reliable bond cleaner?",
    a: "Here's how to choose a bond cleaner you can trust:\n\n1. **Check reviews** — Look for Google Reviews, Facebook reviews, and Word of Mouth ratings. A company with 4.5+ stars and many reviews is a good sign.\n2. **Ask about a guarantee** — A reliable bond cleaner offers a re-clean guarantee if the real estate agent is not satisfied.\n3. **Get a written quote** — Avoid companies that only give verbal prices. A written quote protects you.\n4. **Check their checklist** — Ask if they follow a REIV-compliant checklist.\n5. **Confirm insurance** — Insured cleaners protect you if anything gets damaged during the clean.\n6. **Ask about experience** — How long have they been cleaning rental properties in Melbourne? Experience matters.\n7. **Compare prices** — Don't just go with the cheapest. The quality of the clean directly affects your bond refund.",
  },
  {
    q: "Can I book a bond cleaning company online with satisfaction guarantee?",
    a: "Yes! You can easily book Tru End of Lease Cleaning online through our contact form or via WhatsApp. We offer a 100% satisfaction guarantee — if your property manager or real estate agent is not happy with our clean, we'll come back and re-clean for free. Our online booking process is simple and quick. Just fill in your details, tell us about your property, and we'll get back to you with a fixed-price quote. We offer flexible booking times including weekends and same-day appointments where available.",
  },
  {
    q: "How much is a cleaner per hour in Melbourne?",
    a: "In Melbourne, a regular cleaner typically charges between $35 and $55 per hour for standard house cleaning. For specialist end of lease or bond cleaning, rates are usually $45 to $70 per hour due to the higher level of detail required. Most professional bond cleaning companies don't charge by the hour though — they charge a fixed price based on the size of the property. This gives you certainty about the total cost upfront.",
  },
  {
    q: "How much is an end of lease clean in Australia?",
    a: "Across Australia, end of lease cleaning typically costs: Studio: $200–$300 | 1-bedroom: $250–$350 | 2-bedroom: $300–$450 | 3-bedroom: $400–$550 | 4-bedroom: $500–$700. Prices vary by city — Sydney and Melbourne tend to be slightly higher than Brisbane and Adelaide. Additional services like carpet steam cleaning, oven cleaning, and window cleaning add to the total cost. Always confirm what's included in the price before you book.",
  },
  {
    q: "How much to pay a cleaner for 3 hours?",
    a: "For a general house cleaner in Melbourne, 3 hours of cleaning would typically cost between $105 and $165 (at $35–$55 per hour). For a specialist end of lease cleaner, 3 hours would cost between $135 and $210 (at $45–$70 per hour). However, for a proper bond clean of even a small apartment, 3 hours is usually not enough to do a thorough job. Most 1-bedroom apartments take 4–6 hours to clean to bond standard. We recommend booking a fixed-price package rather than paying by the hour for end of lease cleaning.",
  },
  {
    q: "What is the 20-minute rule in cleaning?",
    a: "The 20-minute rule in cleaning means you break your cleaning tasks into 20-minute bursts or sessions. Instead of trying to clean an entire house in one go (which can feel overwhelming), you focus on one area or task for just 20 minutes, then take a short break. This makes cleaning feel manageable and less stressful. For day-to-day tidying and maintenance cleaning, the 20-minute rule is great. However, for end of lease or bond cleaning, you need a full, thorough clean — not a 20-minute session. That's where professional cleaners come in.",
  },
  {
    q: "What is bond back cleaning?",
    a: "Bond back cleaning is another name for end of lease cleaning or bond cleaning. It refers to a professional, comprehensive clean of a rental property that is specifically designed to help tenants get their security deposit (bond) returned in full. The clean covers every area of the property to the standard required by the real estate agent or landlord. Bond back cleaning is one of the most important things you can do when moving out of a rental property, as it directly affects how much of your bond money you get back.",
  },
  {
    q: "Is bond cleaning required in QLD?",
    a: "Yes, bond cleaning is effectively required in Queensland. When you rent a property in QLD, you sign a lease agreement that requires you to return the property in the same condition it was in when you moved in (fair wear and tear excepted). If the property is not clean enough, your landlord can make a claim against your bond through the Residential Tenancies Authority (RTA) to pay for professional cleaning. While Queensland no longer requires a professional cleaning receipt, the property still needs to be at a professional standard. Hiring a professional bond cleaner is the safest way to ensure you get your full bond back.",
  },
];

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>
          Tru End of Lease Cleaning Melbourne | 100% Bond Back Guarantee
        </title>
        <meta
          name="description"
          content="Professional end of lease cleaning in Melbourne. 100% bond back guarantee, REIV-compliant, experienced cleaners. Book online today. Call 0488 841 883."
        />
        <meta
          name="keywords"
          content="end of lease cleaning Melbourne, bond cleaning Melbourne, bond back cleaning, exit cleaning Melbourne, vacate cleaning Melbourne"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <meta
          property="og:title"
          content="Tru End of Lease Cleaning Melbourne | 100% Bond Back Guarantee"
        />
        <meta
          property="og:description"
          content="Melbourne's most trusted end of lease cleaning service. Get your full bond back with our satisfaction guarantee. Book online today."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="/assets/generated/hero-cleaning-team.dim_1200x600.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Tru End of Lease Cleaning Melbourne"
        />
        <meta
          name="twitter:description"
          content="Professional end of lease cleaning Melbourne. 100% bond back guarantee."
        />
        <link rel="canonical" href="https://trubondcleaningmelbourne.com.au/" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden gradient-hero">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-cleaning-team.dim_1200x600.jpg')",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              Melbourne's #1 Bond Cleaning Service
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
              Melbourne's Most Trusted
              <span className="text-sky-300 block mt-1">
                End of Lease Cleaning
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Get Your Full Bond Back — Guaranteed. We clean every corner so
              your real estate agent is happy and you get every dollar of your
              deposit back.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact">
                <Button
                  data-ocid="hero.quote.button"
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-bold text-base px-8 shadow-hero"
                >
                  Get a Free Quote
                  <ChevronRight className="ml-1 h-5 w-5" />
                </Button>
              </Link>
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  data-ocid="hero.whatsapp.button"
                  size="lg"
                  variant="outline"
                  className="bg-green-500 text-white border-green-500 hover:bg-green-600 hover:border-green-600 font-bold text-base px-8"
                >
                  <SiWhatsapp className="mr-2 h-5 w-5" />
                  Call Us Now
                </Button>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              {[
                "100% Bond Back Guarantee",
                "Same-Day Available",
                "All Melbourne Suburbs",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-white/90 text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <img
              src="/assets/generated/hero-cleaning-team.dim_1200x600.jpg"
              alt="Professional end of lease cleaning team Melbourne - Tru End of Lease Cleaning"
              className="rounded-2xl shadow-hero w-full object-cover max-h-96 border-4 border-white/20"
            />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { number: "500+", label: "Happy Clients" },
              { number: "100%", label: "Bond Back Rate" },
              { number: "5★", label: "Average Rating" },
              { number: "8+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label} className="py-2">
                <div className="text-2xl md:text-3xl font-display font-bold text-primary">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section
        className="section-padding bg-background"
        aria-labelledby="services-heading"
      >
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2
              id="services-heading"
              className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
            >
              Our End of Lease Cleaning Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer a full range of cleaning services to get your rental
              property spotless and help you get every dollar of your bond back.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <Link
                key={service.href}
                to={service.href}
                data-ocid={`services.item.${i + 1}`}
              >
                <Card className="group overflow-hidden h-full hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={service.img}
                      alt={service.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-display font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {service.desc}
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-primary text-sm font-medium">
                      Learn more <ChevronRight className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="section-padding bg-secondary"
        aria-labelledby="why-heading"
      >
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2
              id="why-heading"
              className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
            >
              Why Choose Tru End of Lease Cleaning?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We've helped hundreds of Melbourne renters get their full bond
              back. Here's why they choose us.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-xl p-6 shadow-xs border border-border flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        className="section-padding bg-background"
        aria-labelledby="how-heading"
      >
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2
              id="how-heading"
              className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
            >
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Getting your bond back is easy with Tru End of Lease Cleaning.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Book Online or Call Us",
                desc: "Fill in our simple online form or send us a WhatsApp message. Tell us the size of your property and your preferred date. We'll give you a fixed-price quote straight away.",
                img: "/assets/generated/cleaning-checklist.dim_800x500.jpg",
                alt: "Book end of lease cleaning Melbourne online",
              },
              {
                step: "2",
                title: "We Clean Your Place Top to Bottom",
                desc: "Our trained cleaners arrive on time and work through our REIV-compliant checklist. We clean every room, every surface, every appliance — nothing gets missed.",
                img: "/assets/generated/hero-cleaning-team.dim_1200x600.jpg",
                alt: "Professional cleaners cleaning Melbourne rental property",
              },
              {
                step: "3",
                title: "Get Your Full Bond Back",
                desc: "Your property manager does the final inspection and ticks everything off. If they find anything we missed, we come back and fix it for free. Then you get your full bond back.",
                img: "/assets/generated/bond-back-guarantee.dim_800x500.jpg",
                alt: "Bond back guarantee Melbourne cleaning",
              },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="relative inline-block mb-4">
                  <img
                    src={step.img}
                    alt={step.alt}
                    className="w-full rounded-xl shadow-card aspect-video object-cover"
                  />
                  <span className="absolute -top-3 -left-3 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-display font-bold text-lg shadow-card">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="section-padding gradient-cta"
        aria-labelledby="testimonials-heading"
      >
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2
              id="testimonials-heading"
              className="text-3xl md:text-4xl font-display font-bold text-white mb-4"
            >
              What Our Melbourne Customers Say
            </h2>
            <p className="text-white/80 text-lg">
              Real reviews from real Melbourne renters who got their bond back.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card
                key={t.name}
                data-ocid={`testimonials.item.${i + 1}`}
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white"
              >
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].slice(0, t.rating).map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-4 text-white/90">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-xs text-white/70">
                        {t.suburb}, Melbourne
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Suburbs We Serve */}
      <section
        className="section-padding bg-muted/30"
        aria-labelledby="suburbs-heading"
      >
        <div className="container-wide max-w-5xl">
          <div className="text-center mb-10">
            <h2
              id="suburbs-heading"
              className="font-display text-3xl font-bold text-foreground mb-3"
            >
              Melbourne Suburbs We Serve
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We provide professional end of lease cleaning across all Melbourne
              suburbs. Click your suburb below for local information and a free
              quote.
            </p>
          </div>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
            data-ocid="suburbs.list"
          >
            {[
              { name: "South Yarra", href: "/suburbs/south-yarra" },
              { name: "Richmond", href: "/suburbs/richmond" },
              { name: "Fitzroy", href: "/suburbs/fitzroy" },
              { name: "St Kilda", href: "/suburbs/st-kilda" },
              { name: "Northcote", href: "/suburbs/northcote" },
              { name: "Brunswick", href: "/suburbs/brunswick" },
              { name: "Carlton", href: "/suburbs/carlton" },
              { name: "Prahran", href: "/suburbs/prahran" },
              { name: "Toorak", href: "/suburbs/toorak" },
              { name: "Hawthorn", href: "/suburbs/hawthorn" },
              { name: "Box Hill", href: "/suburbs/box-hill" },
              { name: "Dandenong", href: "/suburbs/dandenong" },
              { name: "Frankston", href: "/suburbs/frankston" },
              { name: "Footscray", href: "/suburbs/footscray" },
              { name: "Docklands", href: "/suburbs/docklands" },
            ].map((suburb, i) => (
              <Link
                key={suburb.href}
                to={suburb.href}
                data-ocid={`suburbs.item.${i + 1}`}
                className="flex items-center justify-center p-3 rounded-lg border border-border bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 text-sm font-medium text-center shadow-sm"
              >
                {suburb.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        className="section-padding bg-background"
        aria-labelledby="faq-heading"
      >
        <div className="container-wide max-w-4xl">
          <div className="text-center mb-12">
            <h2
              id="faq-heading"
              className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4"
            >
              Frequently Asked Questions About Bond Cleaning
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about end of lease cleaning in
              Melbourne.
            </p>
          </div>
          <Accordion
            type="single"
            collapsible
            className="space-y-3"
            data-ocid="faq.list"
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${faq.q}`}
                data-ocid={`faq.item.${i + 1}`}
                className="bg-white rounded-xl border border-border px-6 shadow-xs"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-primary py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5 whitespace-pre-line">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="section-padding bg-primary"
        aria-labelledby="cta-heading"
      >
        <div className="container-wide text-center">
          <h2
            id="cta-heading"
            className="text-3xl md:text-4xl font-display font-bold text-white mb-4"
          >
            Ready to Get Your Full Bond Back?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your end of lease clean today. We cover all Melbourne suburbs
            and offer same-day appointments. Our 100% bond back guarantee means
            you have nothing to lose.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="cta.book.button"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold px-10 text-base"
              >
                Book Your Clean Now
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                data-ocid="cta.whatsapp.button"
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 font-bold px-10 text-base"
              >
                <SiWhatsapp className="mr-2 h-5 w-5 text-green-400" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
