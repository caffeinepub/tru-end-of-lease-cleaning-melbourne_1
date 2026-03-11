import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function StKildaPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning St Kilda | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in St Kilda Melbourne. Bond back guaranteed service by Tru End of Lease Cleaning. Same-day bookings. Free quote available now!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/st-kilda"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning St Kilda | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in St Kilda. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning St Kilda
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional bond cleaning service in a St Kilda Melbourne beachside apartment"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            End of Lease Cleaning in Sunny St Kilda
          </h2>
          <p>
            St Kilda is one of Melbourne's most famous and fun suburbs. From the
            beautiful beach and Luna Park to Acland Street's amazing cake shops,
            there's so much to love about living here. When your tenancy ends,
            making sure your rental is spotlessly clean is the key to getting
            your bond money back.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> specialises in
            bond cleans for St Kilda's many apartments, flats, and houses. We
            know the local real estate agents well and understand exactly what
            they look for during final inspections.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            What We Do in Your St Kilda Rental
          </h2>
          <p>
            St Kilda has everything from beachside studio apartments to large
            terrace homes. No matter what type of property you rent, we clean it
            all:
          </p>
          <ul>
            <li>
              <strong>Salt and sand-affected areas:</strong> We deep clean
              kitchens and bathrooms that have been affected by the coastal air
              near the beach.
            </li>
            <li>
              <strong>Oven and kitchen appliances:</strong> We degrease ovens,
              microwaves, and rangehoods so they look like new.
            </li>
            <li>
              <strong>Bathroom and laundry:</strong> We remove soap scum, mould,
              and calcium build-up from tiles, showers, and baths.
            </li>
            <li>
              <strong>Carpets and hard floors:</strong> Steam cleaning for
              carpets and mopping for tiles and timber floors.
            </li>
            <li>
              <strong>Windows and fly screens:</strong> A big deal in beachside
              suburbs — we clean all glass, tracks, and screens.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Bond Back Guarantee in St Kilda
          </h2>
          <p>
            We stand behind every clean we do. Our{" "}
            <strong>100% bond back guarantee</strong> means if your property
            manager or landlord is not completely satisfied with the clean, we
            come back and fix any issues for free. We don't leave until the job
            is done right.
          </p>
          <p>
            St Kilda is a busy rental market with high tenant turnover. That
            means property managers here are very particular. Our REIV-compliant
            cleaning checklist covers every requirement, so you won't get any
            nasty surprises on inspection day.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Servicing All of St Kilda
          </h2>
          <p>
            We clean properties near Fitzroy Street, Acland Street, Barkly
            Street, St Kilda Road, and the Esplanade. Contact us today for a
            free, fast quote!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your St Kilda Bond Clean Today
          </h3>
          <p className="text-gray-600 mb-4">
            100% bond back guarantee. Professional and insured cleaners.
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
