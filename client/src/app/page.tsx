import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const categories = [
    { name: "Home Cleaning", icon: "🧹", count: "120+ Pros", bg: "bg-pink-50 dark:bg-pink-950/20" },
    { name: "Appliance Repair", icon: "🔌", count: "80+ Pros", bg: "bg-blue-50 dark:bg-blue-950/20" },
    { name: "Personal Grooming", icon: "💇‍♂️", count: "150+ Pros", bg: "bg-purple-50 dark:bg-purple-950/20" },
    { name: "IT & Tech Support", icon: "💻", count: "90+ Pros", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
    { name: "Moving & Packing", icon: "📦", count: "60+ Pros", bg: "bg-amber-50 dark:bg-amber-950/20" },
    { name: "Event Management", icon: "🎉", count: "110+ Pros", bg: "bg-indigo-50 dark:bg-indigo-950/20" },
  ];

  const featuredServices = [
    { title: "Deep Home Disinfection Service", vendor: "Sparkle Cleaners Ltd.", price: 49, rating: 4.8, reviews: 92, image: "/public/vercel.svg", category: "Home Cleaning" },
    { title: "Smart TV & AC Maintenance", vendor: "FixIt Pro Services", price: 35, rating: 4.9, reviews: 143, image: "/public/vercel.svg", category: "Appliance Repair" },
    { title: "Executive Men's Grooming Package", vendor: "The Royal Salon", price: 25, rating: 4.7, reviews: 76, image: "/public/vercel.svg", category: "Personal Grooming" },
  ];

  const stats = [
    { value: "10,000+", label: "Successful Bookings" },
    { value: "450+", label: "Verified Professionals" },
    { value: "99.2%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Customer Support" },
  ];

  const testimonials = [
    { quote: "Booking a cleaning service was incredibly fast and easy. The professional arrived exactly on time and did an amazing job!", author: "Sarah Jenkins", role: "Homeowner", avatar: "👩" },
    { quote: "As a vendor, ServiceHub helped me scale my repair business. The slot scheduler makes managing bookings effortless.", author: "Marcus Vance", role: "AC Technician Pro", avatar: "👨" },
  ];

  const faqs = [
    { q: "How do I book an appointment?", a: "Simply browse services, choose your preferred vendor, select an available date and time slot, and confirm your booking instantly." },
    { q: "Are all service providers verified?", a: "Yes. Every vendor must submit official business details and phone number, which are audited and verified by our Admin team before they can list services." },
    { q: "What happens if I need to cancel my booking?", a: "You can easily cancel your booking directly from your Customer Dashboard up to 24 hours prior to the scheduled service time." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-tr from-indigo-900 via-slate-900 to-indigo-950 text-white py-24 px-6 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              ⚡ Book local professionals instantly
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-200">
              Your On-Demand Service Companion
            </h1>
            <p className="text-lg text-indigo-100/80 max-w-lg mx-auto md:mx-0">
              Instantly find and book top-rated local experts for home cleaning, appliance repairs, styling, moving, and event management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/services" className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-lg shadow-indigo-600/30 transition transform hover:-translate-y-0.5">
                Explore Services
              </Link>
              <Link href="/register" className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg font-semibold border border-slate-700 transition transform hover:-translate-y-0.5">
                Join as Vendor
              </Link>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="relative w-80 h-80 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-1 shadow-2xl">
              <div className="w-full h-full bg-slate-900 rounded-2xl flex flex-col items-center justify-center p-8 text-center space-y-4">
                <span className="text-6xl">🛠️</span>
                <h3 className="text-2xl font-bold">Smart Scheduling</h3>
                <p className="text-sm text-zinc-400">Select pre-allocated time slots and get automated booking confirmations instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-zinc-950 dark:text-white">Popular Service Categories</h2>
            <p className="text-zinc-500 max-w-lg mx-auto">Explore verified, high-quality local services to make your everyday chores hassle-free.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat, idx) => (
              <div key={idx} className={`p-6 rounded-2xl ${cat.bg} border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 hover:shadow-xl transition transform hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center space-y-3`}>
                <span className="text-4xl">{cat.icon}</span>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-white">{cat.name}</h3>
                <span className="text-xs text-zinc-500">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-zinc-950 dark:text-white">How ServiceHub Works</h2>
            <p className="text-zinc-500 max-w-lg mx-auto">Get your tasks done in three incredibly easy steps.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl shadow-sm text-center space-y-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-bold text-lg">1</span>
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white">Search Services</h3>
              <p className="text-zinc-500 text-sm">Select services, refine by location, price, rating, and find your perfect professional.</p>
            </div>
            <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl shadow-sm text-center space-y-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-bold text-lg">2</span>
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white">Pick a Time Slot</h3>
              <p className="text-zinc-500 text-sm">Pick a date and inspect the real-time free/busy slots set by the vendor. Book with one click.</p>
            </div>
            <div className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl shadow-sm text-center space-y-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-bold text-lg">3</span>
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white">Enjoy Service</h3>
              <p className="text-zinc-500 text-sm">The expert arrives at your doorstep and provides top-tier service. Release status to completed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED SERVICES */}
      <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left space-y-2">
              <h2 className="text-3xl font-bold text-zinc-950 dark:text-white">Featured Services</h2>
              <p className="text-zinc-500">Book highly recommended services from verified local businesses.</p>
            </div>
            <Link href="/services" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 text-sm font-semibold flex items-center gap-1">
              View All Services &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredServices.map((service, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-4xl relative">
                  <span>🛠️</span>
                  <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs text-zinc-400">{service.vendor}</span>
                    <h3 className="font-bold text-lg text-zinc-900 dark:text-white line-clamp-1">{service.title}</h3>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">${service.price}</span>
                    <div className="flex items-center gap-1 text-sm text-amber-500">
                      <span>★</span>
                      <span className="font-bold text-zinc-900 dark:text-zinc-100">{service.rating}</span>
                      <span className="text-zinc-500">({service.reviews})</span>
                    </div>
                  </div>
                  <Link href="/services" className="block text-center w-full bg-indigo-50 dark:bg-indigo-950/30 hover:bg-indigo-100 dark:hover:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold py-2 rounded-lg transition text-sm">
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VENDOR CTA */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-slate-900 to-zinc-900 rounded-3xl p-8 md:p-16 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.1),transparent_40%)]" />
            <div className="space-y-4 text-center md:text-left relative z-10 max-w-xl">
              <h2 className="text-3xl font-bold text-white">Grow Your Business with ServiceHub</h2>
              <p className="text-zinc-400 text-sm md:text-base">
                List your services, manage booking time slots, communicate with customers, and accept secure payments. Grow your brand with automated booking management.
              </p>
            </div>
            <div className="relative z-10 flex-shrink-0">
              <Link href="/register" className="px-8 py-3.5 bg-white text-slate-900 hover:bg-zinc-100 rounded-lg font-semibold shadow-xl transition block text-center">
                Register as Vendor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STATS SECTION */}
      <section className="py-16 px-6 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="text-4xl font-extrabold text-indigo-200">{stat.value}</h3>
              <p className="text-sm text-indigo-100/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-zinc-950 dark:text-white">Customer Reviews</h2>
            <p className="text-zinc-500 max-w-lg mx-auto">Hear what our satisfied clients and business partners say about their experience.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((test, idx) => (
              <div key={idx} className="p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/40 dark:border-zinc-800 rounded-2xl flex gap-4">
                <span className="text-4xl">{test.avatar}</span>
                <div className="space-y-3">
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm italic">"{test.quote}"</p>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{test.author}</h4>
                    <span className="text-xs text-zinc-500">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ & NEWSLETTER */}
      <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-zinc-950 dark:text-white">Frequently Asked Questions</h2>
              <p className="text-zinc-500 text-sm">Got questions? We have got answers.</p>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-5 bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-xl space-y-2 shadow-sm">
                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm">{faq.q}</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-6 bg-indigo-600 text-white p-8 md:p-12 rounded-3xl shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold">Subscribe to our newsletter</h3>
            <p className="text-indigo-100 text-sm leading-relaxed">
              Stay updated with the latest service additions, vendor discounts, and professional tips straight in your inbox.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-grow rounded-lg border border-indigo-400/50 bg-indigo-700/30 text-white placeholder-indigo-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="bg-white text-indigo-600 hover:bg-zinc-100 rounded-lg px-6 py-2.5 text-sm font-semibold transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
