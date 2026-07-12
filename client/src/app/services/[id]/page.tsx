import SlotPicker from "@/components/booking/SlotPicker.js";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  let service = null;
  try {
    const res = await fetch(`${BACKEND_URL}/api/services/${id}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      service = data.success ? data.data : null;
    }
  } catch (error) {
    console.error("Error fetching service details:", error);
  }

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <span className="text-5xl">⚠️</span>
        <h2 className="text-2xl font-bold">Service Not Found</h2>
        <p className="text-zinc-500">The service you are looking for does not exist or has been removed.</p>
        <Link href="/services" className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold">
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/services" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 text-sm font-semibold mb-6 inline-block">
        &larr; Back to Services
      </Link>
      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-2 space-y-6">
          <div className="h-64 bg-indigo-50 dark:bg-indigo-950/20 rounded-3xl flex items-center justify-center text-7xl relative border border-zinc-200/50 dark:border-zinc-800">
            <span>🛠️</span>
            <span className="absolute top-6 left-6 bg-indigo-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
              {service.category}
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {service.title}
            </h1>
            <div className="flex gap-4 items-center text-sm text-zinc-500">
              <span>Vendor ID: {service.vendorId}</span>
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 space-y-4">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-white">Service Description</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed whitespace-pre-wrap">
              {service.description || "No description provided for this service."}
            </p>
          </div>
        </div>
        <div className="md:col-span-1 space-y-6">
          <div className="bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200/30 p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Service Price</span>
              <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">${service.price}</p>
            </div>
          </div>
          <SlotPicker serviceId={service._id} vendorId={service.vendorId} />
        </div>
      </div>
    </div>
  );
}
