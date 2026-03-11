import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function BoxHillPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning Box Hill | Tru End of Lease Cleaning Melbourne
        </title>
        <meta
          name="description"
          content="End of lease cleaning in Box Hill Melbourne. Bond back guaranteed service from Tru End of Lease Cleaning. Serving all Box Hill streets. Book now!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/box-hill"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning Box Hill | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in Box Hill Melbourne. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning Box Hill
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="End of lease cleaning professionals working in a Box Hill Melbourne rental home"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Box Hill's Best End of Lease Cleaning Service
          </h2>
          <p>
            Box Hill is a vibrant, multicultural suburb in Melbourne's eastern
            suburbs, famous for its amazing Asian food, large shopping centre,
            and great transport connections. Many families, students, and
            professionals rent in Box Hill. When it's time to move out, getting
            a proper bond clean is the most important thing you can do to
            protect your deposit.
          </p>
          <p>
            <strong>Tru End of Lease Cleaning Melbourne</strong> is experienced
            with Box Hill rental properties. We understand the high expectations
            of Box Hill's property managers and we deliver a clean that meets
            every requirement.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Our Box Hill End of Lease Cleaning Checklist
          </h2>
          <ul>
            <li>
              <strong>Kitchen deep clean:</strong> Oven, stovetop, rangehood,
              microwave, cupboards, drawers, benchtops, and sink.
            </li>
            <li>
              <strong>Bathroom and toilet:</strong> Full scrub of tiles, grout,
              shower, bath, toilet, and vanity. Mould removal included.
            </li>
            <li>
              <strong>Bedrooms and living areas:</strong> Wardrobe interiors and
              exteriors, ceiling fans, light fittings, skirting boards, and
              doors.
            </li>
            <li>
              <strong>Carpets:</strong> Professional hot water extraction steam
              cleaning removes stains, odours, and dust mites.
            </li>
            <li>
              <strong>Hard floors:</strong> Swept and mopped to a spotless
              finish.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Why Box Hill Families Trust Us
          </h2>
          <p>
            Many Box Hill rental homes have families with children living in
            them, which means kitchens and bathrooms get a real workout. Our
            team is experienced at tackling tough grease, sticky residue, and
            stubborn soap scum. We use safe, non-toxic cleaning products that
            are child-friendly and eco-conscious.
          </p>
          <p>
            We offer a <strong>100% bond back guarantee</strong> on all Box Hill
            cleans. Our team arrives on time, works efficiently, and doesn't
            leave until the job is done to the highest standard.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            We Cover All of Box Hill
          </h2>
          <p>
            We service Box Hill, Box Hill North, and Box Hill South including
            Main Street, Whitehorse Road, and surrounding streets. Get your free
            quote today!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Book Your Box Hill End of Lease Clean
          </h3>
          <p className="text-gray-600 mb-4">
            Family-friendly products. Bond back guaranteed. Easy booking.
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
