import { auth } from "@/lib/auth.js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const role = (session.user as any).role || "user";

  return (
    <div className="flex flex-1 min-h-[calc(100vh-4rem)] bg-zinc-50 dark:bg-zinc-950">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 p-6 space-y-6">
        <div className="space-y-1">
          <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Account</p>
          <p className="font-bold text-sm text-zinc-850 dark:text-zinc-100 truncate">{session.user.name}</p>
          <span className="inline-block bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border border-indigo-500/20">
            {role}
          </span>
        </div>
        
        <nav className="flex flex-col gap-1">
          <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-2">Navigation</p>
          {role === "vendor" && (
            <>
              <Link href="/dashboard/services" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-450 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 py-2 px-3 rounded-lg font-semibold text-sm transition">
                Manage Services
              </Link>
              <Link href="/dashboard/availability" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-450 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 py-2 px-3 rounded-lg font-semibold text-sm transition">
                Configure Slots
              </Link>
              <Link href="/dashboard/booking-requests" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-450 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 py-2 px-3 rounded-lg font-semibold text-sm transition">
                Booking Requests
              </Link>
            </>
          )}
          {role === "user" && (
            <Link href="/dashboard/bookings" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-450 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 py-2 px-3 rounded-lg font-semibold text-sm transition">
              My Bookings
            </Link>
          )}
          {role === "admin" && (
            <Link href="/dashboard/admin" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-450 hover:bg-zinc-50 dark:hover:bg-zinc-850/50 py-2 px-3 rounded-lg font-semibold text-sm transition">
              Admin Moderation
            </Link>
          )}
        </nav>
      </aside>
      
      {/* Main dashboard content */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">{children}</main>
    </div>
  );
}
