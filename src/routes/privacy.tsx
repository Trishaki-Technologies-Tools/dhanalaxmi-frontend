import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, Smartphone, ShieldCheck, EyeOff, Database, FileText } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/reveal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Dhanalaxmi Jewellers" },
      {
        name: "description",
        content:
          "Privacy Policy of Shree Dhanlaxmi Jewellers — how we keep your personal details, mobile OTP login, and payment information safe.",
      },
      { property: "og:title", content: "Privacy Policy — Dhanalaxmi Jewellers" },
      {
        property: "og:description",
        content: "Our no-spam promise, safe payment system, and customer data protection rules.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PrivacyPage,
});

const privacyPoints = [
  {
    icon: Smartphone,
    title: "1. What Details We Take & Why",
    content:
      "We only ask for what is needed to deliver your order and keep your account logged in safely: your Full Name, Mobile Number (for quick SMS OTP login and order updates), and Delivery Address (for insured parcel delivery). We do not collect extra personal details or share your browsing activity.",
  },
  {
    icon: Lock,
    title: "2. No Passwords & Safe SMS OTP Login",
    content:
      "To protect you from password theft, Dhanalaxmi Jewellers uses simple 6-digit SMS OTP login through MSG91 SMS service. Every OTP works only once and expires in 10 minutes.",
  },
  {
    icon: ShieldCheck,
    title: "3. 100% Safe & Protected Payments",
    content:
      "We never save your debit/credit card numbers, CVV, UPI PIN, or net banking passwords. All online payments go directly through RBI-approved, secure payment gateways with full encryption.",
  },
  {
    icon: EyeOff,
    title: "4. No Spam Calls or Sharing Your Number",
    content:
      "Your phone number and personal details will NEVER be sold, rented, or given to third-party marketing companies. We only send important SMS updates: login OTP, order confirmation, and parcel tracking links.",
  },
  {
    icon: Database,
    title: "5. Stay Logged In Safely on Your Device",
    content:
      "For your ease, your browser saves a secure login token so you stay signed in without entering an OTP every time you visit. You can log out anytime by clicking 'Sign out'.",
  },
  {
    icon: FileText,
    title: "6. Your Rights & Deleting Your Data",
    content:
      "Your data belongs to you. You can change your name, saved delivery addresses, and wishlist items anytime in your account page. You can also ask us to remove your account and data by contacting our support team.",
  },
];

function PrivacyPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <SectionHeading
          eyebrow="Trust & Safety"
          title="Privacy Policy"
          description="We protect your personal details with the same care as the purity of our silver."
          align="left"
        />

        <div className="mt-6 text-xs text-muted-foreground">
          <span>Effective Date: September 2026</span> · <span>Following Indian Digital Personal Data Protection (DPDP) rules</span>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {privacyPoints.map(({ icon: Icon, title, content }, index) => (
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

        {/* Reassurance Banner */}
        <Reveal delay={0.4} className="mt-16">
          <div className="rounded-3xl border border-maroon/25 bg-[#F6D7B0]/30 p-8 sm:p-12 text-foreground">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-maroon">
                Our Privacy Promise
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                Your trust means everything to us
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                If you have any questions about your personal details, please email our support team at{" "}
                <strong className="text-foreground">privacy@dhanalaxmijewellers.com</strong> or call our shop at{" "}
                <strong className="text-foreground">+91 99026 86326</strong>.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to="/terms"
                  className="rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:bg-maroon-deep transition-colors"
                >
                  Read Terms of Service
                </Link>
                <Link
                  to="/shop"
                  className="rounded-full border border-maroon/40 bg-background/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-maroon hover:bg-maroon hover:text-white transition-colors"
                >
                  Back to Shop
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
