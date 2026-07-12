"use client";
import { useState } from "react";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

interface BookingProps {
  _id: string;
  serviceId: string;
  customerId: string;
  vendorId: string;
  date: string;
  slot: string;
  status: string;
}

const STATUS_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  pending: { bg: "#FEF9EE", color: "#92670A", border: "#F5E4B6" },
  confirmed: { bg: "var(--cl-accent-light)", color: "var(--cl-accent)", border: "var(--cl-accent-border)" },
  completed: { bg: "var(--cl-text)", color: "white", border: "var(--cl-text)" },
  cancelled: { bg: "var(--cl-warm-gray)", color: "var(--cl-text-subtle)", border: "var(--cl-border)" },
  rejected: { bg: "var(--cl-warm-gray)", color: "var(--cl-text-subtle)", border: "var(--cl-border)" },
};

export default function BookingRequestCard({ booking }: { booking: BookingProps }) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [status, setStatus] = useState(booking.status);

  const updateStatus = async (newStatus: string) => {
    setLoading(newStatus);
    try {
      await http.patch(`/api/bookings/${booking._id}/status`, { status: newStatus });
      setStatus(newStatus);
      router.refresh();
    } catch {
      alert("Failed to update booking status.");
    } finally {
      setLoading(null);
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
      <div className="p-5 grid grid-cols-2 gap-4">
        {[
          { label: "Date", value: booking.date },
          { label: "Time Slot", value: booking.slot },
          { label: "Service ID", value: `…${booking.serviceId.slice(-6)}` },
          { label: "Customer ID", value: `…${booking.customerId.slice(-6)}` },
        ].map((item, i) => (
          <div key={i}>
            <p className="cl-label">{item.label}</p>
            <p className="text-sm font-semibold" style={{ color: "var(--cl-text)" }}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      {status === "pending" && (
        <div className="px-5 pb-5 grid grid-cols-2 gap-2">
          <button
            disabled={loading !== null}
            onClick={() => updateStatus("confirmed")}
            className="py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
            style={{ background: "var(--cl-text)", color: "white", border: "1px solid var(--cl-text)", opacity: loading === "confirmed" ? 0.6 : 1 }}
          >
            {loading === "confirmed" ? "…" : "Approve"}
          </button>
          <button
            disabled={loading !== null}
            onClick={() => updateStatus("rejected")}
            className="py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
            style={{ background: "transparent", color: "#C0392B", border: "1px solid var(--cl-border-strong)", opacity: loading === "rejected" ? 0.6 : 1 }}
          >
            {loading === "rejected" ? "…" : "Reject"}
          </button>
        </div>
      )}
      {status === "confirmed" && (
        <div className="px-5 pb-5">
          <button
            disabled={loading !== null}
            onClick={() => updateStatus("completed")}
            className="w-full py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer"
            style={{ background: "var(--cl-text)", color: "white", border: "1px solid var(--cl-text)", opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "…" : "Mark Completed"}
          </button>
        </div>
      )}
    </div>
  );
}
