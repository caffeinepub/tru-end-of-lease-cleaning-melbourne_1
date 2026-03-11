import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function RichmondPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Richmond | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Richmond Melbourne. Bond back guaranteed, REIV-compliant checklists, same-day bookings. Call Tru End of Lease Cleaning today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/richmond"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Richmond | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Richmond. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Richmond
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional end of lease cleaning service in Richmond Melbourne"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Moving Out of Richmond? We've Got You Covered!
          </h2>
          <p>
            Richmond is a fantastic suburb right next to the Melbourne CBD. It's
            known for its great restaurants on Victoria Street, cool bars on
            Swan Street, and the MCG just down the road. If you're moving out of
            a Richmond rental, you need a proper end of lease clean to get your
            bond back.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> knows Richmond
            inside out. We've cleaned hundreds of homes and apartments in this
            suburb. We know what Richmond property managers expect, and we
            deliver a clean that ticks every box on their checklist.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Our Complete Richmond Cleaning Service
          </h2>
          <p>
            We clean every part of your Richmond property from top to bottom:
          </p>
          <ul>
            <li>
              <strong>Full kitchen clean:</strong> Oven, rangehood, stovetop,
              sink, cupboards inside and out, and benchtops.
            </li>
            <li>
              <strong>Bathroom and laundry:</strong> Shower screens, grout,
              toilet, vanity, and tiles cleaned until they sparkle.
            </li>
            <li>
              <strong>All living spaces:</strong> Skirting boards, doors, light
              fittings, power points, and walls spot-cleaned.
            </li>
            <li>
              <strong>Carpet steam cleaning:</strong> We use hot water
              extraction to lift stains and remove allergens from your carpets.
            </li>
            <li>
              <strong>Windows and tracks:</strong> Inside glass, frames, tracks
              and sills wiped clean.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Why Richmond Renters Choose Us
          </h2>
          <p>
            Richmond has a mix of old Victorian terraces, modern apartments, and
            townhouses. Each property type needs a different kind of attention.
            Our experienced cleaners know how to deal with the unique challenges
            of older Richmond properties — things like built-up grime in older
            kitchens or stained grout in vintage bathrooms.
          </p>
          <p>
            We offer a <strong>100% bond back guarantee</strong>. If your real
            estate agent isn't happy, we return for a free re-clean. We also use
            eco-friendly cleaning products that are safe for kids and pets.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Serving All of Richmond
          </h2>
          <p>
            We cover all streets in Richmond, including areas near Bridge Road,
            Church Street, Swan Street, and Victoria Street. No job is too big
            or too small. Contact us for a fast, free quote and let us take the
            stress out of moving day!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Richmond End of Lease Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Free quote. Bond back guaranteed. Friendly team.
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
