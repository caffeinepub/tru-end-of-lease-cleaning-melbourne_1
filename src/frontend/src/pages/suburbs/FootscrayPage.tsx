import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function FootscrayPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Footscray | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Footscray Melbourne. Bond back guaranteed by Tru End of Lease Cleaning. Affordable, thorough, and reliable. Book today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/footscray"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Footscray | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Footscray. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Footscray
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional bond cleaning team in a Footscray Melbourne rental property"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Footscray Renters — We Help You Get Your Bond Back
          </h2>
          <p>
            Footscray is a fantastic, vibrant suburb just minutes from
            Melbourne's CBD. It's famous for its incredible multicultural food
            scene on Hopkins Street, the growing arts community, and its easy
            access to the city by train or tram. Footscray is changing fast,
            with lots of new apartments and renovated homes entering the rental
            market.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> is here for
            Footscray renters. Whether you're in one of the suburb's new
            apartment towers or a classic inner-west terrace, we deliver a clean
            that gets your full bond back.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Complete Footscray Bond Clean Service
          </h2>
          <ul>
            <li>
              <strong>Kitchen:</strong> Oven interior and exterior, stovetop,
              rangehood filters, microwave, all cupboards and drawers,
              benchtops, and sink.
            </li>
            <li>
              <strong>Bathrooms:</strong> Shower screens, tiles, grout, toilet,
              bath, vanity, mirrors — completely cleaned and disinfected.
            </li>
            <li>
              <strong>All living areas:</strong> Skirting boards, light
              fittings, ceiling fans, power points, doors, and spot-cleaned
              walls.
            </li>
            <li>
              <strong>Carpets:</strong> Professional steam cleaning with hot
              water extraction.
            </li>
            <li>
              <strong>Hard floors:</strong> Thoroughly swept and mopped.
            </li>
            <li>
              <strong>Windows:</strong> Interior glass, tracks, sills, and
              frames cleaned and streak-free.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Why Footscray Renters Choose Tru
          </h2>
          <p>
            Footscray has a strong community spirit and people who care about
            doing the right thing. We share those values. We treat your rental
            property with respect and clean it as if it were our own home. Our
            team is friendly, punctual, and professional.
          </p>
          <p>
            We back every clean with a <strong>100% bond back guarantee</strong>
            . If anything is flagged by your property manager, we return and fix
            it for free. We also use eco-friendly, non-toxic products
            throughout.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            All of Footscray Covered
          </h2>
          <p>
            We service all Footscray streets including Hopkins Street, Barkly
            Street, Nicholson Street, and surrounding areas including Seddon and
            Yarraville. Contact us for a free quote today!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Footscray Bond Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Community-focused, eco-friendly, and bond back guaranteed.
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
