import ServiceCard from "@/components/services/ServiceCard.js";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function VendorProfilePage({ params }: PageProps) {
  const { id } = await params;
  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  let profile = null;
  let services = [];

  try {
    // 1. Fetch vendor profile
    const profileRes = await fetch(`${BACKEND_URL}/api/vendors/${id}`, {
      cache: "no-store",
    });
    if (profileRes.ok) {
      const profileData = await profileRes.json();
      profile = profileData.success ? profileData.data : null;
    }

    // 2. Fetch all services and filter for this vendor
    const servicesRes = await fetch(`${BACKEND_URL}/api/services`, {
      cache: "no-store",
    });
    if (servicesRes.ok) {
      const servicesData = await servicesRes.json();
      const allServices = servicesData.success ? servicesData.data : [];
      services = allServices.filter((s: any) => s.vendorId === id);
    }
  } catch (error) {
    console.error("Error fetching vendor details:", error);
  }

  if (!profile) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <span className="text-5xl">⚠️</span>
        <h2 className="text-2xl font-bold">Vendor Not Found</h2>
        <p className="text-zinc-500">The vendor profile you are looking for does not exist.</p>
        <Link href="/" className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-semibold">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Vendor Profile Header */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🏢</span>
            <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
              {profile.businessName}
            </h1>
            {profile.isVerified ? (
              <span className="bg-emerald-100 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-bold">
                ✓ Verified Pro
              </span>
            ) : (
              <span className="bg-zinc-100 text-zinc-500 text-xs px-2.5 py-1 rounded-full font-bold">
                Under Review
              </span>
            )}
          </div>
          <p className="text-zinc-500 text-sm max-w-xl leading-relaxed">
            Address: {profile.address}
          </p>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-xs text-zinc-500 uppercase font-semibold">Contact Phone</span>
          <a href={`tel:${profile.phone}`} className="text-xl font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
            {profile.phone}
          </a>
        </div>
      </div>

      {/* Services offered by this vendor */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Services Offered</h2>
        {services.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900">
            <p className="text-zinc-500 text-sm">No services listed by this vendor yet.</p>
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
  );
}
