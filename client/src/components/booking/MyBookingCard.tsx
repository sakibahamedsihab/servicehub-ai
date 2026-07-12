"use client";
import { useState } from "react";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

interface BookingProps {
  _id: string;
  date: string;
  slot: string;
  status: string;
  service?: {
    title: string;
  };
  vendor?: {
    name: string;
  };
}

const STATUS_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  pending: { bg: "#FEF9EE", color: "#92670A", border: "#F5E4B6" },
  confirmed: { bg: "var(--cl-accent-light)", color: "var(--cl-accent)", border: "var(--cl-accent-border)" },
  completed: { bg: "var(--cl-text)", color: "white", border: "var(--cl-text)" },
  cancelled: { bg: "var(--cl-warm-gray)", color: "var(--cl-text-subtle)", border: "var(--cl-border)" },
  rejected: { bg: "var(--cl-warm-gray)", color: "var(--cl-text-subtle)", border: "var(--cl-border)" },
};

export default function MyBookingCard({ booking }: { booking: BookingProps }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(booking.status);

  const handleCancel = async () => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    setLoading(true);
    try {
      await http.patch(`/api/bookings/${booking._id}/cancel`, {});
      setStatus("cancelled");
      router.refresh();
    } catch {
      alert("Failed to cancel booking.");
    } finally {
      setLoading(false);
    }
  };

  const st = STATUS_STYLES[status] ?? STATUS_STYLES.pending;

  return (
    <div style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderBottom: "1px solid var(--cl-border)", background: "var(--cl-warm-gray)" }}
      >
        <p className="text-xs font-mono" style={{ color: "var(--cl-text-muted)" }}>
          #{booking._id.slice(-8).toUpperCase()}
        </p>
        <span
          className="cl-badge"
          style={{ background: st.bg, color: st.color, borderColor: st.border }}
        >
          {status}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        <div>
          <p className="cl-label">Service</p>
          <p className="text-base font-semibold" style={{ color: "var(--cl-text)" }}>
            {booking.service?.title || "Unknown Service"}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-2">
          {[
            { label: "Date", value: booking.date },
            { label: "Time Slot", value: booking.slot },
            { label: "Provider", value: booking.vendor?.name || "Unknown Vendor" },
          ].map((item, i) => (
            <div key={i}>
              <p className="cl-label">{item.label}</p>
              <p className="text-sm font-semibold truncate" style={{ color: "var(--cl-text)" }}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {["pending", "confirmed"].includes(status) && (
        <div className="px-5 pb-5">
          <button
            disabled={loading}
            onClick={handleCancel}
            className="w-full py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            style={{
              background: "transparent",
              border: "1px solid var(--cl-border-strong)",
              color: "#C0392B",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Cancelling…" : "Cancel Appointment"}
          </button>
        </div>
      )}
    </div>
  );
}
