import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function NorthcotePage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Northcote | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="Professional end of lease cleaning in Northcote Melbourne. Bond back guaranteed. Tru End of Lease Cleaning serves all Northcote streets. Free quote today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/northcote"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Northcote | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Northcote. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Northcote
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Bond cleaning professionals cleaning a Northcote Melbourne rental home"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Northcote's Most Trusted End of Lease Cleaners
          </h2>
          <p>
            Northcote is a wonderful suburb known for its village-like feel,
            great cafes on High Street, and beautiful tree-lined streets. It's a
            favourite suburb for families and young professionals alike. When
            your lease ends, getting a professional clean done right is
            essential to claiming your bond back in full.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> has helped many
            Northcote tenants leave their rentals in perfect condition. We
            follow the Real Estate Institute of Victoria (REIV) checklist so
            your property passes inspection first time.
          </p>

          <h2 className="text-2xl font-semibond text-teal-600 mt-6 mb-3">
            Our Northcote Cleaning Checklist
          </h2>
          <p>
            We take care of absolutely everything in your Northcote property:
          </p>
          <ul>
            <li>
              <strong>Kitchen:</strong> Oven, grill, stovetop, rangehood,
              microwave, cupboards, benchtops, and splashbacks all cleaned and
              degreased.
            </li>
            <li>
              <strong>Bathrooms:</strong> Shower, bath, toilet, vanity, mirrors,
              and tiles scrubbed clean. Mould treated and removed.
            </li>
            <li>
              <strong>Bedrooms:</strong> Built-in wardrobe interiors, shelves,
              hanging rails, and all surfaces wiped down.
            </li>
            <li>
              <strong>Living areas:</strong> Ceiling fans, light fittings,
              skirting boards, doors, and walls spot-cleaned.
            </li>
            <li>
              <strong>Laundry:</strong> Tub, taps, and lint traps cleaned.
            </li>
            <li>
              <strong>Carpets:</strong> Professional steam cleaning using hot
              water extraction.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Why Northcote Tenants Trust Tru
          </h2>
          <p>
            Northcote has lots of older Federation and Victorian-style homes
            that can have tricky spots to clean — like ornate cornices, original
            floorboards, and older-style kitchens. Our team is experienced with
            these property types and knows how to get them looking amazing
            without causing any damage.
          </p>
          <p>
            We also offer a <strong>100% bond back guarantee</strong>. If
            anything gets flagged in the final inspection, we return and fix it
            free of charge. We use safe, eco-friendly products throughout.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            We Cover All of Northcote
          </h2>
          <p>
            We service all areas including High Street, Separation Street, St
            Georges Road, and Clarke Street. Get in touch today for a free
            quote!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Northcote End of Lease Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Experienced, insured, and bond back guaranteed.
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
