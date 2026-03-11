import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function FitzroyPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Fitzroy | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="Looking for end of lease cleaning in Fitzroy? Tru End of Lease Cleaning provides thorough bond cleans with a 100% bond back guarantee. Book now!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/fitzroy"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Fitzroy | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Fitzroy. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Fitzroy
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="End of lease cleaning professionals working in a Fitzroy Melbourne rental property"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Leaving Your Fitzroy Rental? Get Your Bond Back!
          </h2>
          <p>
            Fitzroy is one of Melbourne's hippest and most creative suburbs.
            With its amazing street art, independent coffee shops, and heritage
            terraces on Brunswick Street, it's no wonder so many people love
            calling Fitzroy home. But when it's time to move on, getting your
            rental property properly cleaned is really important.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> helps Fitzroy
            renters get every dollar of their bond back. We do a thorough,
            professional clean that meets or exceeds the standards set by your
            property manager or real estate agent.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Everything We Clean in Fitzroy Properties
          </h2>
          <p>
            Fitzroy is famous for its beautiful old terraces and converted
            warehouse apartments. These homes can have unique cleaning
            challenges — think high ceilings, exposed brick, and older fixtures.
            Our team is experienced with all of it:
          </p>
          <ul>
            <li>
              <strong>Kitchen deep clean:</strong> We tackle stubborn grease in
              older ovens, clean rangehoods, degrease stovetops, and wipe every
              cupboard surface.
            </li>
            <li>
              <strong>Bathroom scrub:</strong> Tiles, grout, shower glass, bath,
              toilet and vanity — all polished until they shine.
            </li>
            <li>
              <strong>Living areas and bedrooms:</strong> Skirting boards,
              cornices, doors, light switches, and built-in wardrobes.
            </li>
            <li>
              <strong>Carpets:</strong> Hot water steam extraction removes
              deep-set stains, odours, and dust mites.
            </li>
            <li>
              <strong>Outdoor areas:</strong> Courtyards, balconies, and shared
              laundries cleaned as needed.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Our Bond Back Guarantee for Fitzroy
          </h2>
          <p>
            We are so confident in our cleaning that we offer a{" "}
            <strong>100% bond back guarantee</strong>. If your property manager
            does a final inspection and finds anything that needs more
            attention, we come back to fix it at no extra cost to you. This
            gives you complete peace of mind when you move out.
          </p>
          <p>
            We use eco-friendly, non-toxic products — great for the environment
            and safe for your family and pets. Our team is fully insured and
            police-checked.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            We Serve All of Fitzroy
          </h2>
          <p>
            Whether you live near Smith Street, Brunswick Street, Johnston
            Street, or Alexandra Parade, we cover every street in Fitzroy.
            Contact us now for a free, no-obligation quote!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Fitzroy Bond Clean Today
          </h3>
          <p className="text-gray-600 mb-4">
            Fast, thorough, and guaranteed. Get your bond back stress-free.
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
