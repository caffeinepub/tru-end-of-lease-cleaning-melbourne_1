import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function DocklandsPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Docklands | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Docklands Melbourne. Premium apartment bond cleans with 100% bond back guarantee. Tru End of Lease Cleaning. Book now!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/docklands"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Docklands | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Docklands Melbourne. Bond back guarantee. Apartment specialists."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Docklands
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional end of lease cleaning in a modern Docklands Melbourne high-rise apartment"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Docklands Apartment Cleaning Specialists
          </h2>
          <p>
            Docklands is one of Melbourne's most exciting newer suburbs, right
            on the waterfront next to the CBD. It's home to hundreds of modern
            apartment towers, great restaurants, Marvel Stadium, and beautiful
            harbour views. Many people rent apartments in Docklands, and when
            their lease ends, they need a high-quality professional clean to get
            their bond back.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> specialises in
            Docklands apartment cleans. We understand the specific needs of
            modern high-rise properties and know exactly what Docklands property
            managers look for.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Modern Apartment Cleaning in Docklands
          </h2>
          <p>
            Docklands apartments often have open-plan layouts, floor-to-ceiling
            windows, and modern appliances. We clean all of it:
          </p>
          <ul>
            <li>
              <strong>Modern kitchens:</strong> We clean induction stovetops,
              built-in ovens, dishwashers, rangehoods, stone benchtops, and all
              cupboards without scratching surfaces.
            </li>
            <li>
              <strong>Ensuite and main bathrooms:</strong> We remove soap scum
              from glass shower screens, clean marble or stone tiles, and polish
              all fixtures.
            </li>
            <li>
              <strong>Open-plan living and bedrooms:</strong> Skirting boards,
              window sills, light switches, built-in wardrobes, and balcony
              doors.
            </li>
            <li>
              <strong>Balconies:</strong> We sweep and wash down balcony floors
              and glass balustrades.
            </li>
            <li>
              <strong>Floor-to-ceiling windows:</strong> Inside glass cleaned
              streak-free — a speciality for Docklands apartments with big
              windows.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Bond Back Guarantee for Docklands
          </h2>
          <p>
            Docklands apartment bonds can be quite large because rents are
            higher. That makes it even more important to hire a cleaner you can
            trust. Our <strong>100% bond back guarantee</strong> means we take
            full responsibility for the quality of our work. If your property
            manager raises any issues, we return at no extra cost.
          </p>
          <p>
            We are fully insured, police-checked, and experienced with modern
            luxury apartment cleaning. We use premium, eco-friendly products
            that won't damage contemporary surfaces and finishes.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Covering All of Docklands
          </h2>
          <p>
            We service all Docklands precincts including NewQuay, Victoria
            Harbour, and Waterfront City. Contact us for a free quote — we'd
            love to help you get your full bond back!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Docklands Apartment Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Luxury apartment specialists. 100% bond back guaranteed.
          </p>
          <Button
            asChild
            className="bg-teal-600 hover:bg-teal-700 text-white"
            data-ocid="suburb.primary_button"
          >
            <Link to="/contact">Get a Free Quote</Link>
          </Button>
        </div>
      </main>
    </>
  );
}
