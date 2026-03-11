import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function HawthornPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Hawthorn | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Hawthorn Melbourne. Bond back guaranteed, REIV compliant. Tru End of Lease Cleaning serves all Hawthorn streets. Book now!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/hawthorn"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Hawthorn | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Hawthorn. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Hawthorn
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional bond cleaning team working in a Hawthorn Melbourne property"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Hawthorn's Trusted End of Lease Cleaners
          </h2>
          <p>
            Hawthorn is a lovely suburb along the Yarra River, known for its
            beautiful Victorian and Edwardian homes, Swinburne University, and
            Glenferrie Road's great shops. If you're moving out of your Hawthorn
            rental, a professional end of lease clean is the most important step
            to getting your bond money back.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> has cleaned
            many Hawthorn properties and knows exactly what local agents need to
            see. We use the official REIV checklist and follow it closely on
            every job.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Complete Clean for Hawthorn Rentals
          </h2>
          <ul>
            <li>
              <strong>Kitchen:</strong> Oven, rangehood, stovetop, cupboards,
              drawers, benchtops, and sink cleaned from top to bottom.
            </li>
            <li>
              <strong>Bathrooms:</strong> Tiles, grout, shower screens, bath,
              toilet, and vanity scrubbed clean. Mould treated.
            </li>
            <li>
              <strong>All rooms:</strong> Skirting boards, picture rails, light
              fittings, power points, doors, and walls.
            </li>
            <li>
              <strong>Carpets:</strong> Professional steam cleaning with hot
              water extraction for all carpet areas.
            </li>
            <li>
              <strong>Windows:</strong> Inside glass, tracks, sills, and frames
              cleaned to a streak-free finish.
            </li>
            <li>
              <strong>Garage and outdoor:</strong> Garage floors swept,
              balconies cleaned as required.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Hawthorn Homes Need Special Care
          </h2>
          <p>
            Many Hawthorn properties are heritage-listed or have original
            character features like ornate ceilings, timber floors, and period
            fireplaces. Our experienced cleaners know how to look after these
            special features carefully. We clean them thoroughly without causing
            any damage.
          </p>
          <p>
            Every clean comes with our <strong>100% bond back guarantee</strong>
            . If your final inspection raises any concerns, we come back for
            free. We're that confident in our work.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            All of Hawthorn Covered
          </h2>
          <p>
            We service all Hawthorn streets including Glenferrie Road, Burwood
            Road, Auburn Road, and Power Street, as well as Hawthorn East.
            Contact us for a free quote today!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Hawthorn Bond Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Character home specialists. 100% bond back guaranteed.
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
