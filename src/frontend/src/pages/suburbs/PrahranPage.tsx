import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function PrahranPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Prahran | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Prahran Melbourne. Professional bond cleaners with 100% bond back guarantee. Tru End of Lease Cleaning — book today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/prahran"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Prahran | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Prahran. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Prahran
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional end of lease cleaning in a Prahran Melbourne apartment"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Prahran Renters — Get Your Full Bond Back!
          </h2>
          <p>
            Prahran is a buzzing Melbourne suburb with a great mix of bars,
            restaurants, markets, and boutique shops along Commercial Road and
            Chapel Street. It's a popular rental area, and when your lease
            finishes, a quality end of lease clean is your best chance at
            getting your full bond back.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> provides
            comprehensive bond cleans for Prahran renters. Our experienced team
            knows exactly what Prahran property managers expect, and we deliver
            a clean that exceeds those expectations every time.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Full Clean Service for Prahran Properties
          </h2>
          <ul>
            <li>
              <strong>Thorough kitchen clean:</strong> Oven, rangehood,
              stovetop, splashback, sink, and all cupboards.
            </li>
            <li>
              <strong>Bathroom perfection:</strong> Shower, bath, toilet,
              vanity, tiles, and mirrors — no spots left behind.
            </li>
            <li>
              <strong>All rooms:</strong> Skirting boards, ceiling fans, light
              switches, and built-in wardrobes cleaned.
            </li>
            <li>
              <strong>Steam carpet cleaning:</strong> Hot water extraction to
              remove stains, allergens, and odours.
            </li>
            <li>
              <strong>Windows and glass:</strong> Streak-free glass cleaning
              inside and out, plus tracks and sills.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Our Prahran Bond Back Promise
          </h2>
          <p>
            Prahran has a very active rental market with many experienced
            landlords and property managers. They know exactly what a properly
            cleaned property looks like. That's why our team follows the
            official REIV (Real Estate Institute of Victoria) checklist on every
            single job.
          </p>
          <p>
            We back every clean with a <strong>100% bond back guarantee</strong>
            . If any issues arise after the final inspection, we return at no
            extra cost. We also use eco-friendly, child-safe cleaning products
            for every job.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Serving All of Prahran
          </h2>
          <p>
            We cover all streets including Commercial Road, High Street,
            Greville Street, and Malvern Road. Get in touch for a free,
            no-obligation quote and we'll get your Prahran rental gleaming!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Prahran Bond Clean Now
          </h3>
          <p className="text-gray-600 mb-4">
            Professional, guaranteed, stress-free end of lease cleaning.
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
