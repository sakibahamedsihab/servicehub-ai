"use client";
import { useState, useEffect } from "react";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

interface SlotPickerProps {
  serviceId: string;
  vendorId: string;
}

interface Slot {
  time: string;
  available: boolean;
}

import toast from "react-hot-toast";

export default function SlotPicker({ serviceId, vendorId }: SlotPickerProps) {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!date) return;
    const fetchSlots = async () => {
      setLoading(true);
      setError("");
      setSelectedSlot("");
      try {
        const res = await http.get(`/api/services/${serviceId}/slots?date=${date}`);
        setSlots(res.slots || []);
      } catch {
        setError("Could not load slots for this date.");
      } finally {
        setLoading(false);
      }
    };
    fetchSlots();
  }, [date, serviceId]);

  const handleBooking = async () => {
    if (!date || !selectedSlot) {
      const msg = "Please select a date and a time slot.";
      setError(msg);
      toast.error(msg);
      return;
    }
    setBookingLoading(true);
    setError("");
    setSuccess("");
    try {
      await http.post("/api/bookings", { serviceId, vendorId, date, slot: selectedSlot });
      setSuccess("Booking requested successfully!");
      toast.success("Booking requested successfully!");
      setTimeout(() => router.push("/dashboard/bookings"), 1500);
    } catch (err: any) {
      let msg = err.message || "Failed to book. Please make sure you are signed in.";
      
      // Rewrite technical role errors to plain english
      if (msg.includes("Access restricted to roles: user, customer")) {
        msg = "Vendors cannot book services. Please log in with a customer account to make a booking.";
      }
      
      setError(msg);
      toast.error(msg);
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}>
      <div className="px-6 py-4" style={{ borderBottom: "1px solid var(--cl-border)" }}>
        <p className="font-semibold text-sm" style={{ color: "var(--cl-text)" }}>Schedule Appointment</p>
      </div>
      <div className="p-6 space-y-5">
        {error && (
          <div className="px-4 py-3 text-xs" style={{ background: "#FEF2F0", border: "1px solid #F5C5BC", color: "#C0392B" }}>
            {error}
          </div>
        )}
        {success && (
          <div className="px-4 py-3 text-xs" style={{ background: "#F0FAF4", border: "1px solid #B6E8C8", color: "#1A7A3C" }}>
            {success}
          </div>
        )}

        <div>
          <label className="cl-label">Choose date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="cl-input"
          />
        </div>

        {date && (
          <div>
            <label className="cl-label">Available time slots</label>
            {loading ? (
              <p className="text-xs" style={{ color: "var(--cl-text-muted)" }}>Loading slots…</p>
            ) : slots.length === 0 ? (
              <p
                className="text-xs p-4 text-center"
                style={{ background: "var(--cl-warm-gray)", border: "1px dashed var(--cl-border-strong)", color: "var(--cl-text-muted)" }}
              >
                No slots available for this date.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-1.5">
                {slots.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    disabled={!s.available}
                    onClick={() => setSelectedSlot(s.time)}
                    className="py-2 text-xs font-semibold transition-colors cursor-pointer"
                    style={{
                      background: selectedSlot === s.time
                        ? "var(--cl-accent)"
                        : !s.available
                        ? "var(--cl-warm-gray)"
                        : "var(--cl-surface)",
                      color: selectedSlot === s.time
                        ? "white"
                        : !s.available
                        ? "var(--cl-text-subtle)"
                        : "var(--cl-text)",
                      border: `1px solid ${selectedSlot === s.time ? "var(--cl-accent)" : "var(--cl-border)"}`,
                      textDecoration: !s.available ? "line-through" : "none",
                      cursor: !s.available ? "not-allowed" : "pointer",
                    }}
                  >
                    {s.time}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          disabled={bookingLoading || !date || !selectedSlot}
          onClick={handleBooking}
          className="cl-btn-primary w-full text-center"
          style={{ opacity: !date || !selectedSlot || bookingLoading ? 0.5 : 1, display: "block" }}
        >
          {bookingLoading ? "Booking…" : "Confirm Booking"}
        </button>
      </div>
    </div>
  );
}
