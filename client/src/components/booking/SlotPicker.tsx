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

export default function SlotPicker({ serviceId, vendorId }: SlotPickerProps) {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!date) return;

    const fetchSlots = async () => {
      setLoading(true);
      setError("");
      setSelectedSlot("");
      try {
        const res = await http.get(`/api/services/${serviceId}/slots?date=${date}`);
        setSlots(res.slots || []);
      } catch (err: any) {
        console.error(err);
        setError("Could not load slots for this date.");
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [date, serviceId]);

  const handleBooking = async () => {
    if (!date || !selectedSlot) {
      setError("Please select a date and an available slot.");
      return;
    }

    setBookingLoading(true);
    setError("");
    setMessage("");

    try {
      await http.post("/api/bookings", {
        serviceId,
        vendorId,
        date,
        slot: selectedSlot,
      });

      setMessage("Success! Your booking has been requested.");
      setTimeout(() => {
        router.push("/dashboard/bookings");
      }, 1500);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to book slot. Make sure you are logged in as a customer.");
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="bg-white border border-zinc-200 p-6 rounded-2xl space-y-6">
      <h3 className="font-bold text-lg text-zinc-900">Schedule Appointment</h3>

      {error && (
        <div className="p-3 bg-red-100 border border-red-200 text-red-650 text-xs rounded-lg font-semibold">
          {error}
        </div>
      )}

      {message && (
        <div className="p-3 bg-emerald-100 border border-emerald-250 text-emerald-650 text-xs rounded-lg font-semibold">
          {message}
        </div>
      )}

      <div className="space-y-4">
        {/* Date Selector */}
        <div>
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Choose Date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
          />
        </div>

        {/* Time Slots grid */}
        {date && (
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Available Time Slots</label>
            {loading ? (
              <p className="text-zinc-500 text-xs">Loading available slots...</p>
            ) : slots.length === 0 ? (
              <p className="text-zinc-500 text-xs bg-zinc-50 p-4 rounded-lg border border-dashed border-zinc-300">
                No slots configured or available for this date.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {slots.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={!s.available}
                    onClick={() => setSelectedSlot(s.time)}
                    className={`py-2 px-3 rounded-lg text-xs font-bold border transition text-center cursor-pointer ${
                      selectedSlot === s.time
                        ? "bg-red-650 border-red-650 text-white"
                        : s.available
                        ? "border-zinc-300 hover:border-red-500 bg-zinc-50 text-zinc-800"
                        : "border-zinc-100 bg-zinc-100 text-zinc-400 cursor-not-allowed line-through"
                    }`}
                  >
                    {s.time}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        disabled={bookingLoading || !date || !selectedSlot}
        onClick={handleBooking}
        className="w-full bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-150 disabled:text-zinc-400 text-white font-bold py-2.5 rounded-lg text-xs transition uppercase tracking-wider shadow-md cursor-pointer"
      >
        {bookingLoading ? "Booking..." : "Book Appointment"}
      </button>
    </div>
  );
}
