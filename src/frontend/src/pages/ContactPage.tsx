import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2, MapPin } from "lucide-react";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

const serviceOptions = [
  "End of Lease Cleaning",
  "Bond Cleaning",
  "Carpet Steam Cleaning",
  "Kitchen Deep Clean",
  "Bathroom Cleaning",
  "Window Cleaning",
  "Oven Cleaning",
  "Full Package (All Services)",
];

const suburbAreas = [
  "Melbourne CBD",
  "South Yarra",
  "St Kilda",
  "Richmond",
  "Fitzroy",
  "Carlton",
  "Brunswick",
  "Collingwood",
  "Northcote",
  "Prahran",
  "Windsor",
  "Toorak",
  "Hawthorn",
  "Camberwell",
  "Glen Waverley",
  "Box Hill",
  "Doncaster",
  "Bundoora",
  "Craigieburn",
  "Werribee",
  "Footscray",
  "Sunshine",
  "Frankston",
  "Dandenong",
  "Ringwood",
  "Lilydale",
  "And all Melbourne suburbs",
];

export default function ContactPage() {
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const id = `enquiry_${Date.now()}`;
      const timestamp = BigInt(Date.now());
      if (actor) {
        await actor.submitEnquiry(
          id,
          form.name,
          form.email,
          form.phone,
          form.service,
          form.message,
          timestamp,
        );
      }
      // Open mailto to send from customer's own email
      const subject = encodeURIComponent(`Cleaning Enquiry - ${form.service}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nMessage: ${form.message}`,
      );
      window.location.href = `mailto:humptydumptybondcleaning@gmail.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
      toast.success("Enquiry sent! We'll be in touch shortly.");
    } catch {
      toast.error("Something went wrong. Please try WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Tru End of Lease Cleaning Melbourne | Free Quote</title>
        <meta
          name="description"
          content="Contact Tru End of Lease Cleaning Melbourne for a free quote. Book online, WhatsApp 0488 841 883. We cover all Melbourne suburbs. Fast response guaranteed."
        />
        <meta
          name="keywords"
          content="contact end of lease cleaning Melbourne, book bond cleaning Melbourne, cleaning quote Melbourne"
        />
        <meta
          property="og:title"
          content="Contact Tru End of Lease Cleaning Melbourne"
        />
        <meta
          property="og:description"
          content="Get a free end of lease cleaning quote for your Melbourne property. Book online or WhatsApp 0488 841 883."
        />
        <meta property="og:type" content="website" />
        <link
          rel="canonical"
          href="https://trubondcleaningmelbourne.com.au/contact"
        />
      </Helmet>

      {/* Hero */}
      <section className="gradient-hero py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Get Your Free Quote
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Ready to get your bond back? Fill in the form below or send us a
            WhatsApp message. We'll get back to you fast with a fixed-price
            quote.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                Send Us an Enquiry
              </h2>
              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="bg-green-50 border border-green-200 rounded-xl p-8 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">
                    Enquiry Sent!
                  </h3>
                  <p className="text-muted-foreground">
                    Thank you! We've received your enquiry and your email client
                    should have opened to send your message. We'll get back to
                    you within a few hours.
                  </p>
                  <Button
                    data-ocid="contact.whatsapp.button"
                    className="mt-6 bg-green-500 hover:bg-green-600 text-white"
                    onClick={() =>
                      window.open("https://wa.me/61488841883", "_blank")
                    }
                  >
                    <SiWhatsapp className="mr-2 h-5 w-5" />
                    Also Chat on WhatsApp
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  data-ocid="contact.modal"
                >
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-sm font-medium text-foreground mb-1 block"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      data-ocid="contact.input"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground mb-1 block"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      data-ocid="contact.email.input"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-sm font-medium text-foreground mb-1 block"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      data-ocid="contact.phone.input"
                      type="tel"
                      placeholder="04XX XXX XXX"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="service"
                      className="text-sm font-medium text-foreground mb-1 block"
                    >
                      Service Required *
                    </Label>
                    <Select
                      onValueChange={(v) =>
                        setForm((p) => ({ ...p, service: v }))
                      }
                      required
                    >
                      <SelectTrigger id="service" data-ocid="contact.select">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceOptions.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label
                      htmlFor="message"
                      className="text-sm font-medium text-foreground mb-1 block"
                    >
                      Message / Property Details
                    </Label>
                    <Textarea
                      id="message"
                      data-ocid="contact.textarea"
                      placeholder="Tell us about your property (bedrooms, bathrooms, special requirements, preferred date...)"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                    />
                  </div>
                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    className="w-full bg-primary text-primary-foreground hover:opacity-90 font-bold"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : null}
                    {submitting
                      ? "Sending..."
                      : "Send Enquiry & Get Free Quote"}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to be contacted by Tru End of Lease
                    Cleaning.
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Other Ways to Reach Us
                </h2>
                <a
                  href="https://wa.me/61488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.whatsapp-card.button"
                  className="flex items-center gap-4 bg-green-50 border border-green-200 rounded-xl p-5 hover:bg-green-100 transition-colors group"
                >
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <SiWhatsapp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground group-hover:text-green-700">
                      WhatsApp
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Chat with us instantly
                    </div>
                    <div className="text-sm font-semibold text-green-600 mt-0.5">
                      0488 841 883
                    </div>
                  </div>
                </a>
              </div>

              <div className="bg-secondary rounded-xl p-5 border border-border">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h3 className="font-display font-bold text-foreground">
                    We Service All Melbourne Suburbs
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {suburbAreas.map((suburb) => (
                    <span
                      key={suburb}
                      className="text-xs bg-white border border-border rounded-full px-3 py-1 text-muted-foreground"
                    >
                      {suburb}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-primary rounded-xl p-5 text-white">
                <h3 className="font-display font-bold text-lg mb-2">
                  Our Promise to You
                </h3>
                <ul className="space-y-2 text-sm text-white/85">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                    100% Bond Back Guarantee
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                    Same-day bookings available
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                    Free re-clean if inspection fails
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                    REIV-compliant cleaning checklist
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                    Experienced, insured cleaners
                  </li>
                </ul>
              </div>

              <img
                src="/assets/generated/cleaning-checklist.dim_800x500.jpg"
                alt="End of lease cleaning checklist Melbourne - Tru End of Lease Cleaning"
                className="rounded-2xl shadow-card w-full aspect-video object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
