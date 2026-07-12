import { auth } from "@/lib/auth.js";
import { headers, cookies } from "next/headers";
import { redirect } from "next/navigation";
import BookingRequestCard from "@/components/booking/BookingRequestCard.js";

export default async function VendorBookingRequestsPage() {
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
  let bookings = [];

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("better-auth.session_token")?.value;

    const res = await fetch(`${BACKEND_URL}/api/bookings/vendor`, {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      const data = await res.json();
      bookings = data.success ? data.data : [];
    }
  } catch (error) {
    console.error("Error fetching vendor booking requests:", error);
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">Booking Requests</h1>
        <p className="text-zinc-500 text-sm">Manage appointments requested by your customers.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900">
          <p className="text-zinc-500 text-sm">No booking requests found.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking: any) => (
            <BookingRequestCard key={booking._id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
}
