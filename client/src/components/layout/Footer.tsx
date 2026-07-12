import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--cl-surface)", borderTop: "1px solid var(--cl-border)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <p className="text-lg font-bold tracking-tight mb-2" style={{ color: "var(--cl-text)", letterSpacing: "-0.02em" }}>
              Service<span style={{ color: "var(--cl-accent)" }}>Hub</span>
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--cl-text-muted)" }}>
              The registry of verified local professionals. Book services, manage slots, grow your business.
            </p>
          </div>
          <div>
            <p className="cl-label mb-3">Services</p>
            <div className="flex flex-col gap-2">
              <Link href="/services" className="text-xs hover:text-[var(--cl-accent)] transition-colors" style={{ color: "var(--cl-text-muted)" }}>Browse All</Link>
              <Link href="/services?category=Home+Cleaning" className="text-xs hover:text-[var(--cl-accent)] transition-colors" style={{ color: "var(--cl-text-muted)" }}>Home Cleaning</Link>
              <Link href="/services?category=Appliance+Repair" className="text-xs hover:text-[var(--cl-accent)] transition-colors" style={{ color: "var(--cl-text-muted)" }}>Appliance Repair</Link>
            </div>
          </div>
          <div>
            <p className="cl-label mb-3">Vendors</p>
            <div className="flex flex-col gap-2">
              <Link href="/register" className="text-xs hover:text-[var(--cl-accent)] transition-colors" style={{ color: "var(--cl-text-muted)" }}>List Your Services</Link>
              <Link href="/dashboard" className="text-xs hover:text-[var(--cl-accent)] transition-colors" style={{ color: "var(--cl-text-muted)" }}>Vendor Dashboard</Link>
            </div>
          </div>
          <div>
            <p className="cl-label mb-3">Account</p>
            <div className="flex flex-col gap-2">
              <Link href="/login" className="text-xs hover:text-[var(--cl-accent)] transition-colors" style={{ color: "var(--cl-text-muted)" }}>Sign In</Link>
              <Link href="/register" className="text-xs hover:text-[var(--cl-accent)] transition-colors" style={{ color: "var(--cl-text-muted)" }}>Create Account</Link>
            </div>
          </div>
        </div>
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-6 text-xs"
          style={{ borderTop: "1px solid var(--cl-border)", color: "var(--cl-text-subtle)" }}
        >
          <p>© {new Date().getFullYear()} ServiceHub. All rights reserved.</p>
          <p>Built with care for local professionals.</p>
        </div>
      </div>
    </footer>
  );
}
