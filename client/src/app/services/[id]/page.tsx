import SlotPicker from "@/components/booking/SlotPicker";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  let service = null;
  try {
    const res = await fetch(`${BACKEND_URL}/api/services/${id}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      service = data.success ? data.data : null;
    }
  } catch {
    // service remains null, handled below
  }

  if (!service) {
    return (
      <div
        className="flex-grow flex items-center justify-center px-6 py-24 text-center"
        style={{ background: "var(--cl-bg)" }}
      >
        <div>
          <p className="text-3xl mb-4">⚠️</p>
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--cl-text)" }}>Service not found</h2>
          <p className="text-sm mb-6" style={{ color: "var(--cl-text-muted)" }}>This service may have been removed.</p>
          <Link href="/services" className="cl-btn-primary">← Back to Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--cl-bg)" }} className="flex-grow">
      {/* Breadcrumb */}
      <div
        className="px-6 py-4"
        style={{ background: "var(--cl-surface)", borderBottom: "1px solid var(--cl-border)" }}
      >
        <div className="max-w-7xl mx-auto">
          <Link
            href="/services"
            className="text-xs font-semibold uppercase tracking-wider transition-colors"
            style={{ color: "var(--cl-accent)" }}
          >
            ← Services
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Left: details */}
          <div className="md:col-span-2 space-y-6">
            {/* Hero image */}
            <div
              className="h-56 flex items-center justify-center text-6xl"
              style={{
                background: "var(--cl-accent-light)",
                border: "1px solid var(--cl-accent-border)",
              }}
            >
              🛠️
            </div>

            {/* Meta */}
            <div>
              <span className="cl-badge cl-badge-accent mb-3">{service.category}</span>
              <h1
                className="text-4xl font-bold mt-2 mb-2"
                style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}
              >
                {service.title}
              </h1>
              <p className="text-xs" style={{ color: "var(--cl-text-subtle)" }}>
                Vendor ID: {service.vendorId}
              </p>
            </div>

            {/* Description */}
            <div style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}>
              <div className="px-6 py-4" style={{ borderBottom: "1px solid var(--cl-border)" }}>
                <p className="font-semibold text-sm" style={{ color: "var(--cl-text)" }}>About this service</p>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed" style={{ color: "var(--cl-text-muted)" }}>
                  {service.description || "No description provided for this service."}
                </p>
              </div>
            </div>
          </div>

          {/* Right: price + booking */}
          <div className="space-y-4">
            {/* Price */}
            <div
              className="p-6 flex items-center justify-between"
              style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}
            >
              <div>
                <p className="cl-label mb-1">Service Price</p>
                <p className="text-4xl font-black" style={{ color: "var(--cl-accent)", letterSpacing: "-0.03em" }}>
                  ${service.price}
                </p>
              </div>
              <span className="text-3xl">💼</span>
            </div>

            {/* SlotPicker */}
            <SlotPicker serviceId={service._id} vendorId={service.vendorId} />
          </div>
        </div>
      </div>
    </div>
  );
}
