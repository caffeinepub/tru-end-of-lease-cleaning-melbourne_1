import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function CarltonPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Carlton | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Carlton Melbourne near Melbourne Uni. Bond back guaranteed, REIV-compliant. Book Tru End of Lease Cleaning today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/carlton"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Carlton | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Carlton Melbourne. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Carlton
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="End of lease cleaning service in a Carlton Melbourne student apartment"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Carlton's Go-To End of Lease Cleaners
          </h2>
          <p>
            Carlton is a vibrant suburb right next to Melbourne's CBD, best
            known for Lygon Street's amazing Italian restaurants, the Melbourne
            Museum, and the University of Melbourne. Lots of students and young
            professionals rent in Carlton, and when it's time to move out, they
            need a reliable end of lease cleaning service to get their bond
            back.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> is Carlton's
            trusted bond cleaning team. We make moving out stress-free by
            handling the entire cleaning job so you can focus on what matters
            most.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Our Carlton Cleaning Covers Everything
          </h2>
          <p>
            Whether it's a tiny student studio or a large family terrace, we
            clean it all:
          </p>
          <ul>
            <li>
              <strong>Kitchen:</strong> We degrease ovens, clean rangehoods,
              scrub stovetops, and wipe every surface inside and out.
            </li>
            <li>
              <strong>Bathrooms:</strong> Tiles, grout, shower screens, baths,
              basins, and toilets cleaned to perfection.
            </li>
            <li>
              <strong>Bedrooms and living areas:</strong> Skirting boards,
              doors, light fittings, ceiling fans, and built-in wardrobes.
            </li>
            <li>
              <strong>Carpets and floors:</strong> Steam cleaning for carpets,
              mopping for hard floors.
            </li>
            <li>
              <strong>Windows:</strong> Interior glass, frames, and tracks
              cleaned thoroughly.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Why Carlton Renters Love Us
          </h2>
          <p>
            Carlton is full of beautiful heritage terrace homes and apartment
            blocks that need careful cleaning. Our team understands the unique
            character of these properties and cleans them with care. We know
            Carlton property managers are thorough inspectors, so we make sure
            every item on the checklist is ticked off.
          </p>
          <p>
            We offer a <strong>100% bond back guarantee</strong> — if your
            property manager isn't satisfied, we return for a free re-clean. No
            stress, no extra cost.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            We Cover All of Carlton
          </h2>
          <p>
            We service all streets in Carlton including Lygon Street, Rathdowne
            Street, Elgin Street, and Princes Street. Contact us now for a free
            quote and book your clean today!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Carlton End of Lease Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Bond back guaranteed. Trusted by Carlton renters.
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
