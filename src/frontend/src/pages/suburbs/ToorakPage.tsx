import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function ToorakPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Toorak | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="Premium end of lease cleaning in Toorak Melbourne. Bond back guaranteed, detail-focused service. Tru End of Lease Cleaning — trusted in Toorak!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/toorak"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Toorak | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Premium end of lease cleaning in Toorak Melbourne. Bond back guarantee. High-standard service guaranteed."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Toorak
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Premium end of lease cleaning service for a Toorak Melbourne luxury rental"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Premium Bond Cleaning for Toorak Properties
          </h2>
          <p>
            Toorak is one of Melbourne's most prestigious and beautiful suburbs.
            With its grand homes, elegant apartments, and leafy streets around
            Toorak Road, it's a very special place to live. Toorak landlords and
            property managers have very high standards — and rightly so. When
            your lease ends, only the most thorough end of lease clean will do.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> provides
            premium bond cleaning for Toorak's discerning tenants. We understand
            that luxury properties require an exceptional level of care,
            attention to detail, and thoroughness.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            What We Clean in Your Toorak Property
          </h2>
          <p>No corner is left untouched in a Tru clean:</p>
          <ul>
            <li>
              <strong>High-end kitchen appliances:</strong> We carefully clean
              luxury ovens, steam ovens, dishwashers, and designer rangehoods
              without causing damage.
            </li>
            <li>
              <strong>Marble and stone surfaces:</strong> Using appropriate,
              non-abrasive products to protect premium materials.
            </li>
            <li>
              <strong>Bathrooms:</strong> Ensuite and main bathrooms cleaned to
              a hotel standard — tiles, vanities, mirrors, shower screens, and
              baths.
            </li>
            <li>
              <strong>Carpets and rugs:</strong> Gentle but effective steam
              cleaning for all carpet types.
            </li>
            <li>
              <strong>Windows and doors:</strong> Spotless glass, polished door
              handles, and clean tracks throughout.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Our Toorak Bond Back Guarantee
          </h2>
          <p>
            Even in Toorak, our <strong>100% bond back guarantee</strong>{" "}
            applies. If your property manager or landlord identifies anything
            that needs attention after our clean, we return at no additional
            cost. We understand that Toorak properties command significant bond
            deposits, and we take that responsibility seriously.
          </p>
          <p>
            Our cleaners are fully insured, police-checked, and trained to work
            carefully in premium properties. We use high-quality, eco-friendly
            products that won't harm delicate surfaces or finishes.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Toorak Coverage
          </h2>
          <p>
            We service all of Toorak including Toorak Road, St Georges Road,
            Orrong Road, and surrounding streets. Contact us today for a
            personalised quote for your Toorak property.
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Toorak End of Lease Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Premium cleaning. Bond back guaranteed. Fully insured team.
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
