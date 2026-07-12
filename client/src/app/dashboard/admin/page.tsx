import { auth } from "@/lib/auth";
import { headers, cookies } from "next/headers";
import { redirect } from "next/navigation";
import VendorVerifyToggle from "@/components/admin/VendorVerifyToggle";

export default async function AdminDashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const role = (session.user as any).role || "user";
  if (role !== "admin") {
    redirect("/dashboard");
  }

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  let stats = {
    totalVendors: 0,
    totalServices: 0,
    totalBookings: 0,
    bookingStats: { pending: 0, confirmed: 0, completed: 0, cancelled: 0, rejected: 0 },
  };
  let vendors = [];

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("better-auth.session_token")?.value;

    // 1. Fetch stats
    const statsRes = await fetch(`${BACKEND_URL}/api/admin/stats`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (statsRes.ok) {
      const statsData = await statsRes.json();
      stats = statsData.success ? statsData.data : stats;
    }

    // 2. Fetch vendor list
    const vendorsRes = await fetch(`${BACKEND_URL}/api/admin/vendors`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (vendorsRes.ok) {
      const vendorsData = await vendorsRes.json();
      vendors = vendorsData.success ? vendorsData.data : [];
    }
  } catch (error) {
    console.error("Error loading admin dashboard details:", error);
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">Admin Moderation</h1>
        <p className="text-zinc-500 text-sm">Review vendor registration profiles and inspect application activity.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-1">
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Total Vendors</span>
          <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{stats.totalVendors}</p>
        </div>
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-1">
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Total Services</span>
          <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{stats.totalServices}</p>
        </div>
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-1">
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Total Bookings</span>
          <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{stats.totalBookings}</p>
        </div>
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-1">
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Completed Bookings</span>
          <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{stats.bookingStats.completed}</p>
        </div>
      </div>

      {/* Vendor Verification */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg text-zinc-900 dark:text-white">Registered Vendor Profiles</h3>
        <VendorVerifyToggle initialVendors={vendors} />
      </div>
    </div>
  );
}
