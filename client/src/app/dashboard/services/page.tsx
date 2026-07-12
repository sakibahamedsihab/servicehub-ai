import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ManageServicesClient from "@/components/services/ManageServicesClient";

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
    <ManageServicesClient initialServices={services} />
  );
}
