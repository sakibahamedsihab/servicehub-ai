import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import SidebarNav from "@/components/dashboard/SidebarNav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) redirect("/login");

  const role = (session.user as any).role || "user";

  const navLinks: { href: string; label: string }[] =
    role === "vendor"
      ? [
          { href: "/dashboard/services", label: "Manage Services" },
          { href: "/dashboard/availability", label: "Configure Slots" },
          { href: "/dashboard/booking-requests", label: "Booking Requests" },
        ]
      : role === "admin"
      ? [{ href: "/dashboard/admin", label: "Vendor Moderation" }]
      : [{ href: "/dashboard/bookings", label: "My Bookings" }];

  return (
    <div className="flex flex-1" style={{ background: "var(--cl-bg)", minHeight: "calc(100vh - 7rem)" }}>
      {/* Sidebar */}
      <aside
        className="w-64 flex-shrink-0 flex flex-col"
        style={{ background: "var(--cl-surface)", borderRight: "1px solid var(--cl-border)" }}
      >
        {/* User info */}
        <div
          className="px-6 py-6 space-y-2"
          style={{ borderBottom: "1px solid var(--cl-border)" }}
        >
          <p className="cl-label">Account</p>
          <p
            className="text-sm font-semibold truncate"
            style={{ color: "var(--cl-text)" }}
          >
            {session.user.name}
          </p>
          <p className="text-xs truncate" style={{ color: "var(--cl-text-muted)" }}>
            {session.user.email}
          </p>
          <span
            className="cl-badge cl-badge-accent mt-2"
            style={{ display: "inline-block" }}
          >
            {role.toUpperCase()}
          </span>
        </div>

        {/* Navigation */}
        <SidebarNav links={navLinks} />

        {/* Footer */}
        <div className="px-6 py-5" style={{ borderTop: "1px solid var(--cl-border)" }}>
          <Link
            href="/"
            className="text-xs transition-colors hover:underline"
            style={{ color: "var(--cl-text-subtle)" }}
          >
            ← Back to site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-grow p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
