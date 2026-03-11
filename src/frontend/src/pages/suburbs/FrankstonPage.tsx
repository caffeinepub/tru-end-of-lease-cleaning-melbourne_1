import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function FrankstonPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Frankston | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Frankston Melbourne. Bond back guaranteed. Tru End of Lease Cleaning covers all Frankston suburbs. Get your free quote today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/frankston"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Frankston | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Frankston. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Frankston
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Bond cleaning professionals cleaning a Frankston Melbourne rental home near the beach"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Moving Out in Frankston? Get Your Bond Back!
          </h2>
          <p>
            Frankston is a popular coastal suburb on Port Phillip Bay, known for
            its beautiful beach, relaxed lifestyle, and growing community. Many
            renters enjoy the mix of beachside living and easy access to
            Melbourne's CBD via the train line. When your Frankston lease ends,
            a thorough professional clean is essential to reclaim your full bond
            deposit.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> services
            Frankston and the surrounding area. We understand that coastal
            living means unique cleaning challenges — things like salt air
            build-up, sand tracked through floors, and moisture in bathrooms. We
            handle all of it.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Our Frankston End of Lease Cleaning Covers:
          </h2>
          <ul>
            <li>
              <strong>Kitchen:</strong> Oven, stovetop, rangehood, microwave,
              cupboards, benchtops, and sink thoroughly cleaned.
            </li>
            <li>
              <strong>Bathrooms:</strong> Tiles, grout, shower, bath, toilet,
              vanity, and mirrors — all cleaned and disinfected.
            </li>
            <li>
              <strong>All rooms:</strong> Skirting boards, ceiling fans, light
              switches, and built-in wardrobes cleaned.
            </li>
            <li>
              <strong>Carpets and floors:</strong> Steam carpet cleaning plus
              swept and mopped hard floors.
            </li>
            <li>
              <strong>Windows and fly screens:</strong> Inside glass, tracks,
              frames, and all fly screens cleaned.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Bond Back Guarantee for Frankston Renters
          </h2>
          <p>
            Frankston has a wide range of rental properties from old fibro beach
            houses to modern apartments and family homes. Our team is
            experienced with every property type. We follow the REIV cleaning
            checklist on every job to make sure nothing is missed.
          </p>
          <p>
            We offer a <strong>100% bond back guarantee</strong>. If your
            property manager finds anything wrong after our clean, we return at
            no extra charge to fix it. We use safe, eco-friendly products on
            every job.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Frankston and Surrounding Areas
          </h2>
          <p>
            We cover all of Frankston including Frankston South, Frankston
            North, Seaford, Carrum Downs, and Langwarrin. Contact us for your
            free quote today!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Frankston Bond Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Coastal property specialists. Bond back guaranteed.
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
