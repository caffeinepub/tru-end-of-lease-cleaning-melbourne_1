import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function DandenongPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Dandenong | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="Affordable end of lease cleaning in Dandenong Melbourne. Bond back guaranteed by Tru End of Lease Cleaning. Serving all Dandenong properties. Book now!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/dandenong"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Dandenong | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Affordable professional end of lease cleaning in Dandenong. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Dandenong
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional end of lease cleaning team in a Dandenong Melbourne rental property"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Dandenong's Trusted Bond Cleaning Team
          </h2>
          <p>
            Dandenong is a busy and important suburb in Melbourne's south-east.
            It has a big shopping precinct, great transport links, and is home
            to many diverse families. Dandenong has lots of rental properties,
            and when it's time to move out, getting your bond back means making
            sure the place is professionally cleaned.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> provides
            affordable, high-quality end of lease cleaning for Dandenong
            renters. We treat every property with the same level of care and
            attention, no matter how big or small.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Full Dandenong Bond Clean Included
          </h2>
          <ul>
            <li>
              <strong>Kitchen:</strong> Deep clean of oven, stovetop, rangehood,
              microwave, sink, benchtops, and all cupboards inside and out.
            </li>
            <li>
              <strong>Bathrooms and laundry:</strong> Tiles, grout, shower
              screens, bath, toilet, vanity, mirrors, and laundry tub.
            </li>
            <li>
              <strong>All rooms:</strong> Walls spot-cleaned, skirting boards,
              light switches, power points, ceiling fans, and built-in
              wardrobes.
            </li>
            <li>
              <strong>Carpets:</strong> Hot water extraction steam cleaning to
              remove all stains and odours.
            </li>
            <li>
              <strong>Floors:</strong> All hard floors swept and mopped to a
              clean finish.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Affordable and Reliable in Dandenong
          </h2>
          <p>
            We know that many Dandenong renters are working families who need a
            great job done at a fair price. Our pricing is transparent and
            competitive, with no hidden fees. We give you a fixed price quote
            upfront so you know exactly what you're paying.
          </p>
          <p>
            Every clean comes with our <strong>100% bond back guarantee</strong>
            . If your property manager isn't happy, we return and fix it at no
            cost to you. We carry full public liability insurance on every job.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Covering All of Greater Dandenong
          </h2>
          <p>
            We service Dandenong, Dandenong North, and Dandenong South including
            Foster Street, Lonsdale Street, and McCrae Street. Call or message
            us for a free quote today!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Dandenong Bond Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Affordable, reliable, and 100% bond back guaranteed.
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
