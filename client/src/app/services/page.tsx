import ServiceFilters from "@/components/services/ServiceFilters";
import ServiceCard from "@/components/services/ServiceCard";
import { Suspense } from "react";

interface SearchParams {
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
}

async function ServicesList({ params }: { params: SearchParams }) {
  const query = new URLSearchParams();
  if (params.category) query.set("category", params.category);
  if (params.minPrice) query.set("minPrice", params.minPrice);
  if (params.maxPrice) query.set("maxPrice", params.maxPrice);
  if (params.sort) query.set("sort", params.sort);

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  let services: any[] = [];
  try {
    const res = await fetch(`${BACKEND_URL}/api/services?${query.toString()}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      services = data.success ? data.data : [];
    }
  } catch (err) {
    console.error("Failed to fetch services:", err);
  }

  return services.length === 0 ? (
    <div
      className="flex flex-col items-center justify-center p-16 text-center"
      style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}
    >
      <p className="text-2xl mb-3">🔍</p>
      <p className="font-semibold text-sm mb-1" style={{ color: "var(--cl-text)" }}>No services found</p>
      <p className="text-xs" style={{ color: "var(--cl-text-muted)" }}>Try adjusting your filters or clear them to view all services.</p>
    </div>
  ) : (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "var(--cl-border)" }}>
      {services.map((service: any) => (
        <ServiceCard key={service._id} service={service} />
      ))}
    </div>
  );
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  return (
    <div style={{ background: "var(--cl-bg)" }} className="flex-grow">
      {/* Page header */}
      <div
        className="px-6 py-10"
        style={{ background: "var(--cl-surface)", borderBottom: "1px solid var(--cl-border)" }}
      >
        <div className="max-w-7xl mx-auto">
          <p className="cl-label mb-2">Registry</p>
          <h1
            className="text-4xl font-bold"
            style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}
          >
            Browse Services
          </h1>
          <p className="text-sm mt-2" style={{ color: "var(--cl-text-muted)" }}>
            Find and book verified local professionals.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Suspense>
              <ServiceFilters />
            </Suspense>
          </div>
          <div className="md:col-span-3">
            <ServicesList params={params} />
          </div>
        </div>
      </div>
    </div>
  );
}
