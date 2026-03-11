import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function BrunswickPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Brunswick | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning Brunswick Melbourne. Bond back guaranteed, eco-friendly products, REIV checklist. Book your Brunswick bond clean with Tru today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/brunswick"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Brunswick | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Brunswick. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Brunswick
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional end of lease cleaners working in a Brunswick Melbourne share house"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Brunswick Bond Cleaning Made Simple
          </h2>
          <p>
            Brunswick is a lively, diverse suburb popular with students,
            artists, and young professionals. Sydney Road is famous for its
            great food, vintage shops, and buzzing nightlife. Moving out of your
            Brunswick rental? The last thing you want is to lose part of your
            bond because of cleaning issues.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> makes the whole
            process simple. We handle every part of the clean so you can relax
            and focus on getting settled in your new home.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            What's Included in Our Brunswick Bond Clean
          </h2>
          <p>
            Brunswick properties range from large share houses to compact studio
            apartments. We clean them all:
          </p>
          <ul>
            <li>
              <strong>Full kitchen clean:</strong> Oven (inside and out),
              stovetop, rangehood filters, microwave, fridge interior if needed,
              and all cupboards and drawers.
            </li>
            <li>
              <strong>Bathrooms and toilets:</strong> Complete clean, including
              grout scrubbing and mould removal.
            </li>
            <li>
              <strong>All rooms:</strong> Walls, skirting boards, light
              switches, door handles, built-in wardrobes, and picture rails
              cleaned.
            </li>
            <li>
              <strong>Carpets:</strong> Hot water extraction steam cleaning to
              remove stains, odours, and allergens.
            </li>
            <li>
              <strong>Hard floors:</strong> Swept and mopped to a streak-free
              finish.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Eco-Friendly Cleaning in Brunswick
          </h2>
          <p>
            Brunswick is a suburb that cares about the environment, and so do
            we. We use{" "}
            <strong>eco-friendly, non-toxic cleaning products</strong> that are
            tough on dirt but gentle on the earth. These products are also safe
            for your children and pets — perfect if you're moving to a new place
            with the family.
          </p>
          <p>
            Our <strong>bond back guarantee</strong> covers all our Brunswick
            cleans. If your property manager raises any concerns, we return at
            no charge.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            We Service All of Brunswick
          </h2>
          <p>
            From Sydney Road to Lygon Street, Barkly Street to Albion Street —
            we cover every street in Brunswick and Brunswick East. Call or
            message us today for a free quote!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Ready to Book Your Brunswick Bond Clean?
          </h3>
          <p className="text-gray-600 mb-4">
            Eco-friendly products. Bond back guaranteed. Easy booking.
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
