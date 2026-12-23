import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Truck, Sparkles, Scale, RefreshCw, PhoneCall, CheckCircle } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/reveal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Dhanalaxmi Jewellers" },
      {
        name: "description",
        content:
          "Terms and conditions for buying BIS hallmarked 925 pure silver jewellery from Shree Dhanlaxmi Jewellers.",
      },
      { property: "og:title", content: "Terms of Service — Dhanalaxmi Jewellers" },
      {
        property: "og:description",
        content: "Our customer promise, silver purity rules, delivery policy, and service terms.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TermsPage,
});

const sections = [
  {
    icon: ShieldCheck,
    title: "1. BIS 925 Hallmarking & Silver Purity Promise",
    content:
      "Every jewellery piece made and sold by Shree Dhanlaxmi Jewellers is guaranteed 92.5% pure silver, with the official Bureau of Indian Standards (BIS) hallmark and maker's stamp. Every order comes with a purity certificate and a clear GST bill showing exact gross and net silver weight.",
  },
  {
    icon: Sparkles,
    title: "2. Free Lifetime Polish & Cleaning",
    content:
      "Silver naturally becomes slightly dull over time when exposed to air and moisture. We give free lifetime machine cleaning and hand polishing for all genuine Dhanalaxmi Jewellers items. You can bring your jewellery to our Belagavi shop or send it by courier to our shop (courier delivery charges apply).",
  },
  {
    icon: Truck,
    title: "3. Safe Insured Delivery Across India",
    content:
      "All online orders are packed in sealed, tamper-proof boxes with full door-to-door delivery insurance. Once sent, you will receive tracking details by SMS. In the rare case a parcel is lost or damaged in delivery, Shree Dhanlaxmi Jewellers will send a quick replacement or give a 100% full refund.",
  },
  {
    icon: RefreshCw,
    title: "4. 7-Day Easy Exchange Policy",
    content:
      "We give a 7-day exchange option from the delivery date for unused items in original condition with price tags and purity certificates kept intact. Custom name engravings and made-to-order custom items cannot be returned or exchanged.",
  },
  {
    icon: Scale,
    title: "5. Clear Daily Silver Rates",
    content:
      "All product prices follow daily silver market rates along with making charges and GST. Once you place an order, your price is fixed and will not change later.",
  },
  {
    icon: PhoneCall,
    title: "6. Mobile OTP Login & Account Safety",
    content:
      "For your safety, your account is linked to your mobile number using SMS OTP login. Please keep your phone safe. Our team will never call or message asking for your bank password or OTP.",
  },
];

function TermsPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <SectionHeading
          eyebrow="Rules & Customer Promise"
          title="Terms of Service"
          description="Simple, clear rules built on over 40 years of honest silver making and BIS hallmarked jewellery."
          align="left"
        />

        <div className="mt-6 text-xs text-muted-foreground">
          <span>Last updated: September 2026</span> · <span>Valid for all online & shop orders</span>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {sections.map(({ icon: Icon, title, content }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <div className="luxe-card h-full bg-card/60 p-7 sm:p-9 border border-border/70 hover:border-maroon/30 transition-all rounded-2xl shadow-sm">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F6D7B0]/60 text-maroon">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground leading-snug">{title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{content}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Contact & Showroom Details Banner */}
        <Reveal delay={0.4} className="mt-16">
          <div className="rounded-3xl border border-maroon/25 bg-[#F6D7B0]/30 p-8 sm:p-12 text-foreground">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-maroon">
                Shop & Customer Support
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                Have questions about our terms or custom orders?
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Visit our shop at Shree Dhanlaxmi Jewellers, Kirloskar Road, Belagavi, Karnataka 590001,
                or call our customer support team at <strong className="text-foreground">+91 99026 86326</strong>.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-maroon-deep transition-colors"
                >
                  Contact Support
                </Link>
                <Link
                  to="/shop"
                  className="rounded-full border border-maroon/40 bg-background/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-maroon hover:bg-maroon hover:text-white transition-colors"
                >
                  View All Products
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
