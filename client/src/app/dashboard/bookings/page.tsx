import { auth } from "@/lib/auth";
import { headers, cookies } from "next/headers";
import { redirect } from "next/navigation";
import MyBookingCard from "@/components/booking/MyBookingCard";

export default async function CustomerBookingsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const role = (session.user as any).role || "user";
  if (role !== "user") {
    redirect("/dashboard");
  }

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  let bookings = [];

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("better-auth.session_token")?.value;

    const res = await fetch(`${BACKEND_URL}/api/bookings/my`, {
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
    console.error("Error fetching customer bookings:", error);
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: "var(--cl-text)" }}>
          My Bookings
        </h1>
        <p className="text-sm" style={{ color: "var(--cl-text-muted)" }}>
          Track the status of your booked service appointments.
        </p>
      </div>

      {bookings.length === 0 ? (
        <div
          className="p-12 text-center"
          style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}
        >
          <p className="text-sm" style={{ color: "var(--cl-text-muted)" }}>
            You have not booked any appointments yet.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking: any) => (
            <MyBookingCard key={booking._id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
}
