import ServiceFilters from "@/components/services/ServiceFilters.js";
import ServiceCard from "@/components/services/ServiceCard.js";

interface SearchParams {
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();

  if (params.category) query.set("category", params.category);
  if (params.minPrice) query.set("minPrice", params.minPrice);
  if (params.maxPrice) query.set("maxPrice", params.maxPrice);
  if (params.sort) query.set("sort", params.sort);

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  
  let services = [];
  try {
    const res = await fetch(`${BACKEND_URL}/api/services?${query.toString()}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      services = data.success ? data.data : [];
    }
  } catch (error) {
    console.error("Failed to fetch services in page:", error);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center space-y-2 mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Browse Services
        </h1>
        <p className="text-zinc-500 text-sm max-w-md mx-auto">
          Find and book the best local professionals for cleaning, repair, style, and events.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <ServiceFilters />
        </div>
        <div className="md:col-span-3">
          {services.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-center space-y-4">
              <span className="text-5xl">🔍</span>
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white">No Services Found</h3>
              <p className="text-zinc-500 text-sm max-w-xs">
                Try modifying your filters or clear them to view all listed services.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service: any) => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
