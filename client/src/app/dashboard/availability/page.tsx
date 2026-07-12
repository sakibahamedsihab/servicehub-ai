import { auth } from "@/lib/auth.js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AvailabilityForm from "@/components/booking/AvailabilityForm.js";

export default async function VendorAvailabilityPage() {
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

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">Availability Settings</h1>
        <p className="text-zinc-500 text-sm">Configure bookable time slots for any date.</p>
      </div>

      <AvailabilityForm vendorId={session.user.id} />
    </div>
  );
}
