"use client";
import Link from "next/link";

export default function Home() {
  const categories = [
    { name: "Home Cleaning", icon: "🧹", count: "120+ Pros" },
    { name: "Appliance Repair", icon: "🔌", count: "80+ Pros" },
    { name: "Personal Grooming", icon: "💇", count: "150+ Pros" },
    { name: "IT & Tech Support", icon: "💻", count: "90+ Pros" },
    { name: "Moving & Packing", icon: "📦", count: "60+ Pros" },
    { name: "Event Management", icon: "🎉", count: "110+ Pros" },
  ];

  const featuredServices = [
    { title: "Deep Home Disinfection Service", vendor: "Sparkle Cleaners Ltd.", price: 49, rating: 4.8, reviews: 92, category: "Home Cleaning" },
    { title: "Smart TV & AC Maintenance", vendor: "FixIt Pro Services", price: 35, rating: 4.9, reviews: 143, category: "Appliance Repair" },
    { title: "Executive Men's Grooming Package", vendor: "The Royal Salon", price: 25, rating: 4.7, reviews: 76, category: "Personal Grooming" },
  ];

  const stats = [
    { value: "10,000+", label: "Bookings Completed" },
    { value: "450+", label: "Verified Professionals" },
    { value: "99.2%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Support Available" },
  ];

  const testimonials = [
    { quote: "Booking was incredibly fast and the professional arrived exactly on time. Genuinely impressive experience.", author: "Sarah Jenkins", role: "Homeowner" },
    { quote: "ServiceHub helped me scale my repair business. The slot scheduler makes managing bookings completely effortless.", author: "Marcus Vance", role: "AC Technician" },
  ];

  const faqs = [
    { q: "How do I book an appointment?", a: "Browse services, select a vendor, pick an available time slot, and confirm your booking instantly." },
    { q: "Are all service providers verified?", a: "Yes. Every vendor submits business details audited by our admin team before listing services." },
    { q: "Can I cancel my booking?", a: "You can cancel directly from your Customer Dashboard up to 24 hours before the scheduled service." },
  ];

  return (
    <div className="flex flex-col">

      {/* HERO */}
      <section className="py-24 px-6" style={{ background: "var(--cl-bg)", borderBottom: "1px solid var(--cl-border)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-4">
            <span
              className="cl-badge cl-badge-accent text-xs"
            >
              Trusted by 10,000+ customers
            </span>
          </div>
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-none"
            style={{ letterSpacing: "-0.03em", color: "var(--cl-text)" }}
          >
            Find and book<br />
            <span style={{ color: "var(--cl-accent)" }}>local experts.</span>
          </h1>
          <p className="text-lg mb-10 max-w-xl" style={{ color: "var(--cl-text-muted)", lineHeight: 1.7 }}>
            ServiceHub connects you with verified local professionals for home cleaning, appliance repair, grooming, IT support, and more — instantly bookable.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/services" className="cl-btn-accent">
              Browse Services
            </Link>
            <Link href="/register" className="cl-btn-outline">
              List Your Business
            </Link>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: "var(--cl-text)", borderBottom: "1px solid #2D2D2B" }}>
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl font-bold" style={{ color: "var(--cl-accent)" }}>{s.value}</p>
              <p className="text-xs uppercase tracking-wider mt-1" style={{ color: "#9C9891" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 px-6" style={{ background: "var(--cl-surface)", borderBottom: "1px solid var(--cl-border)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="cl-label mb-2">Categories</p>
            <h2 className="text-3xl font-bold" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>Popular Service Categories</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px" style={{ background: "var(--cl-border)" }}>
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                href={`/services?category=${encodeURIComponent(cat.name)}`}
                className="flex flex-col items-center text-center p-8 gap-3 transition-colors group"
                style={{ background: "var(--cl-surface)" }}
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                <p className="text-sm font-semibold" style={{ color: "var(--cl-text)" }}>{cat.name}</p>
                <p className="text-xs" style={{ color: "var(--cl-text-subtle)" }}>{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6" style={{ background: "var(--cl-bg)", borderBottom: "1px solid var(--cl-border)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="cl-label mb-2">Process</p>
            <h2 className="text-3xl font-bold" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>How it works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-px" style={{ background: "var(--cl-border)" }}>
            {[
              { n: "01", title: "Search Services", desc: "Filter by category, price, and location. Find the right professional for your needs." },
              { n: "02", title: "Pick a Time Slot", desc: "Browse real-time availability and select a slot that fits your schedule." },
              { n: "03", title: "Enjoy the Service", desc: "Your professional arrives on time. Review and complete the booking afterward." },
            ].map((step, i) => (
              <div key={i} className="p-10" style={{ background: "var(--cl-surface)" }}>
                <p className="text-4xl font-black mb-4" style={{ color: "var(--cl-accent)", letterSpacing: "-0.04em" }}>{step.n}</p>
                <h3 className="text-lg font-semibold mb-3" style={{ color: "var(--cl-text)" }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--cl-text-muted)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-20 px-6" style={{ background: "var(--cl-surface)", borderBottom: "1px solid var(--cl-border)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="cl-label mb-2">Featured</p>
              <h2 className="text-3xl font-bold" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>Top-rated services</h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-semibold uppercase tracking-wider transition-colors"
              style={{ color: "var(--cl-accent)" }}
            >
              View all →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-px" style={{ background: "var(--cl-border)" }}>
            {featuredServices.map((svc, idx) => (
              <div
                key={idx}
                className="flex flex-col"
                style={{ background: "var(--cl-surface)" }}
              >
                <div
                  className="h-40 flex items-center justify-center text-4xl"
                  style={{ background: "var(--cl-accent-light)", borderBottom: "1px solid var(--cl-accent-border)" }}
                >
                  🛠️
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-auto">
                    <span className="cl-badge cl-badge-accent mb-3">{svc.category}</span>
                    <h3 className="font-semibold text-base mb-1 leading-snug" style={{ color: "var(--cl-text)" }}>{svc.title}</h3>
                    <p className="text-xs mb-4" style={{ color: "var(--cl-text-subtle)" }}>by {svc.vendor}</p>
                  </div>
                  <div
                    className="flex justify-between items-center pt-4 mt-4"
                    style={{ borderTop: "1px solid var(--cl-border)" }}
                  >
                    <span className="text-xl font-bold" style={{ color: "var(--cl-accent)" }}>${svc.price}</span>
                    <div className="flex items-center gap-1 text-xs" style={{ color: "var(--cl-text-muted)" }}>
                      <span style={{ color: "#E9B84C" }}>★</span>
                      <span className="font-semibold" style={{ color: "var(--cl-text)" }}>{svc.rating}</span>
                      <span>({svc.reviews})</span>
                    </div>
                  </div>
                  <Link
                    href="/services"
                    className="cl-btn-accent mt-4 text-center"
                    style={{ display: "block" }}
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VENDOR CTA */}
      <section className="py-20 px-6" style={{ background: "var(--cl-bg)", borderBottom: "1px solid var(--cl-border)" }}>
        <div className="max-w-7xl mx-auto">
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-8 p-12"
            style={{ background: "var(--cl-text)", border: "1px solid var(--cl-text)" }}
          >
            <div className="max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--cl-accent)" }}>For Professionals</p>
              <h2 className="text-3xl font-bold mb-3 leading-snug" style={{ color: "white", letterSpacing: "-0.02em" }}>
                Grow your business with ServiceHub
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "#9C9891" }}>
                List your services, configure time slot availability, handle booking requests, and build your professional reputation.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                href="/register"
                className="cl-btn-accent"
                style={{ fontSize: "0.75rem" }}
              >
                Register as a Vendor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6" style={{ background: "var(--cl-surface)", borderBottom: "1px solid var(--cl-border)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="cl-label mb-2">Testimonials</p>
            <h2 className="text-3xl font-bold" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>What customers say</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-px" style={{ background: "var(--cl-border)" }}>
            {testimonials.map((t, i) => (
              <div key={i} className="p-10" style={{ background: "var(--cl-bg)" }}>
                <p
                  className="text-base leading-relaxed mb-6 italic"
                  style={{ color: "var(--cl-text)", fontStyle: "italic" }}
                >
                  "{t.quote}"
                </p>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--cl-text)" }}>{t.author}</p>
                  <p className="text-xs" style={{ color: "var(--cl-text-subtle)" }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + NEWSLETTER */}
      <section className="py-20 px-6" style={{ background: "var(--cl-bg)" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          {/* FAQ */}
          <div>
            <p className="cl-label mb-2">FAQ</p>
            <h2 className="text-3xl font-bold mb-8" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>Frequently asked</h2>
            <div className="flex flex-col" style={{ border: "1px solid var(--cl-border)" }}>
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="p-6"
                  style={{
                    borderBottom: i < faqs.length - 1 ? "1px solid var(--cl-border)" : "none",
                    background: "var(--cl-surface)"
                  }}
                >
                  <h4 className="font-semibold text-sm mb-2" style={{ color: "var(--cl-text)" }}>{faq.q}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--cl-text-muted)" }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div
            className="flex flex-col justify-center p-10"
            style={{ background: "var(--cl-accent-light)", border: "1px solid var(--cl-accent-border)" }}
          >
            <p className="cl-label mb-3" style={{ color: "var(--cl-accent)" }}>Newsletter</p>
            <h3 className="text-2xl font-bold mb-3 leading-snug" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>
              Stay in the loop
            </h3>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--cl-text-muted)" }}>
              Get updates on new services, vendor discounts, and professional tips delivered to your inbox.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); alert("Subscribed!"); }}
              className="flex gap-0"
              style={{ border: "1px solid var(--cl-accent-border)" }}
            >
              <input
                type="email"
                placeholder="your@email.com"
                required
                className="flex-grow px-3 py-2.5 text-sm"
                style={{ background: "white", border: "none", color: "var(--cl-text)", outline: "none" }}
              />
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                style={{ background: "var(--cl-accent)", color: "white", border: "none", flexShrink: 0 }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
