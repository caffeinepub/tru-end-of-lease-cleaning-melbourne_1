import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function SouthYarraPage() {
  return (
    <>
      <Helmet>
        <title>
          End of Lease Cleaning South Yarra | Tru End of Lease Cleaning
          Melbourne
        </title>
        <meta
          name="description"
          content="Need end of lease cleaning in South Yarra? Tru End of Lease Cleaning offers bond back guaranteed cleans for South Yarra renters. Book today!"
        />
        <meta
          name="google-site-verification"
          content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU"
        />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/suburbs/south-yarra"
        />
        <meta
          property="og:title"
          content="End of Lease Cleaning South Yarra | Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Professional end of lease cleaning in South Yarra. Bond back guarantee. Same-day bookings available."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          End of Lease Cleaning South Yarra
        </h1>
        <img
          src="/assets/generated/suburb-cleaning-hero.dim_1200x500.jpg"
          alt="Professional end of lease cleaning team in South Yarra Melbourne apartment"
          className="w-full rounded-xl mb-8 object-cover h-64"
          width={1200}
          height={500}
        />

        <section className="prose prose-lg max-w-none mb-8">
          <h2 className="text-2xl font-semibold text-teal-600 mb-3">
            Moving Out of South Yarra? We Make It Easy!
          </h2>
          <p>
            South Yarra is one of Melbourne's most popular places to live. It
            has great cafes, cool shops on Chapel Street, and beautiful Fawkner
            Park nearby. Lots of people love living here. But when it's time to
            move out, cleaning the whole place can feel really hard and
            stressful.
          </p>
          <p>
            That's where <strong>Tru End of Lease Cleaning Melbourne</strong>{" "}
            comes in. We help renters in South Yarra get their bond money back
            by doing a super thorough clean of the whole property. Your bond is
            a big chunk of money — usually four weeks' rent — and we want to
            make sure you get every dollar back!
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            What We Clean in Your South Yarra Home
          </h2>
          <p>
            Our cleaners go through every single room in your home. Here's what
            we take care of:
          </p>
          <ul>
            <li>
              <strong>Kitchen:</strong> We scrub the oven, clean the stovetop,
              wipe down the rangehood, and make the benchtops and cupboards
              shine. Grease and grime don't stand a chance!
            </li>
            <li>
              <strong>Bathrooms:</strong> We get rid of soap scum, clean the
              toilet inside and out, scrub the shower and bath, and make the
              tiles sparkle.
            </li>
            <li>
              <strong>Bedrooms and Living Areas:</strong> Walls, light switches,
              skirting boards, built-in wardrobes — we clean it all.
            </li>
            <li>
              <strong>Floors and Carpets:</strong> We vacuum, mop, and steam
              clean carpets so they look brand new.
            </li>
            <li>
              <strong>Windows:</strong> We wipe down the glass, tracks, and
              sills so they are crystal clear.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Why South Yarra Renters Trust Us
          </h2>
          <p>
            South Yarra has lots of apartment buildings and townhouses with
            really strict real estate agents. We know exactly what those agents
            look for during inspections. Our checklist follows the Real Estate
            Institute of Victoria (REIV) standards — the official rules that
            property managers use. So when we're done, your home will pass the
            inspection with flying colours.
          </p>
          <p>
            We also offer a <strong>100% bond back guarantee</strong>. That
            means if your property manager finds something we missed, we come
            back and fix it for free. No extra charge, no arguments. Simple as
            that.
          </p>

          <h2 className="text-2xl font-semibold text-teal-600 mt-6 mb-3">
            Book Your South Yarra Clean Today
          </h2>
          <p>
            We service all of South Yarra, including properties near Chapel
            Street, Toorak Road, Domain Road, and the Yarra River. Whether you
            live in a studio apartment or a big family home, we have you
            covered. Our team is friendly, fully insured, and always on time.
          </p>
          <p>
            Don't risk losing your bond. Let our expert team handle the cleaning
            so you can focus on your move. Call us or fill in our easy contact
            form to get a free quote today!
          </p>
        </section>

        <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-teal-700 mb-2">
            Ready to Book Your South Yarra End of Lease Clean?
          </h3>
          <p className="text-gray-600 mb-4">
            Get a free quote in minutes. Bond back guaranteed.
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
