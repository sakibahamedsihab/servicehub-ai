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
        <Link href="/services" className="inline-block bg-zinc-900 text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition">
          Back to Registry
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/services" className="text-red-650 hover:text-red-700 text-sm font-semibold mb-6 inline-block">
        &larr; Back to Services
      </Link>
      <div className="grid md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-2 space-y-6">
          <div className="h-64 bg-red-50/30 rounded-3xl flex items-center justify-center text-7xl relative border border-zinc-200">
            <span>🛠️</span>
            <span className="absolute top-6 left-6 bg-red-650 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
              {service.category}
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-zinc-900">
              {service.title}
            </h1>
            <div className="flex gap-4 items-center text-xs text-zinc-400 font-bold uppercase tracking-wider">
              <span>Vendor ID: {service.vendorId}</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 space-y-4">
            <h3 className="font-bold text-lg text-zinc-900">Service Description</h3>
            <p className="text-zinc-650 text-sm leading-relaxed whitespace-pre-wrap">
              {service.description || "No description provided for this service."}
            </p>
          </div>
        </div>
        <div className="md:col-span-1 space-y-6">
          <div className="bg-red-50/20 border border-red-200/40 p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold block mb-0.5">Service Price</span>
              <p className="text-3xl font-black text-red-650">${service.price}</p>
            </div>
          </div>
          <SlotPicker serviceId={service._id} vendorId={service.vendorId} />
        </div>
      </div>
    </div>
  );
}
