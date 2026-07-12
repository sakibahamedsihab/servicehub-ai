import { auth } from "@/lib/auth.js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ServiceForm from "@/components/services/ServiceForm.js";
import ServiceList from "@/components/services/ServiceList.js";

export default async function VendorServicesPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const role = (session.user as any).role || "user";
  if (role !== "vendor") {
    redirect("/dashboard");
  }

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  let services = [];

  try {
    const res = await fetch(`${BACKEND_URL}/api/services`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      const allServices = data.success ? data.data : [];
      services = allServices.filter((s: any) => s.vendorId === session.user.id);
    }
  } catch (error) {
    console.error("Error loading services for vendor dashboard:", error);
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">My Services</h1>
        <p className="text-zinc-500 text-sm">Add or delete services offered by your business.</p>
      </div>

      <ServiceForm />

      <div className="space-y-4">
        <h3 className="font-bold text-lg text-zinc-900 dark:text-white">Active Service Listings</h3>
        <ServiceList initialServices={services} />
      </div>
    </div>
  );
}
