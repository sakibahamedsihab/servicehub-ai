"use client";
import { useState, useEffect } from "react";
import { http } from "@/lib/http.js";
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

  // Fetch slots whenever the date changes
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
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl space-y-6 shadow-sm">
      <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Schedule Appointment</h3>

      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs rounded-lg">
          {error}
        </div>
      )}

      {message && (
        <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs rounded-lg">
          {message}
        </div>
      )}

      <div className="space-y-4">
        {/* Date Selector */}
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Choose Date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Time Slots grid */}
        {date && (
          <div>
            <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">Available Time Slots</label>
            {loading ? (
              <p className="text-zinc-500 text-xs">Loading available slots...</p>
            ) : slots.length === 0 ? (
              <p className="text-zinc-500 text-xs bg-zinc-50 dark:bg-zinc-850/50 p-4 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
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
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border transition text-center ${
                      selectedSlot === s.time
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : s.available
                        ? "border-zinc-200 dark:border-zinc-800 hover:border-indigo-500 bg-zinc-50 dark:bg-zinc-850 text-zinc-850 dark:text-zinc-100"
                        : "border-zinc-100 dark:border-zinc-850 bg-zinc-100 dark:bg-zinc-900 text-zinc-400 cursor-not-allowed line-through"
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
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-200 disabled:text-zinc-450 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500 text-white font-semibold py-2.5 rounded-lg text-sm transition shadow-lg shadow-indigo-600/10"
      >
        {bookingLoading ? "Booking..." : "Book Appointment"}
      </button>
    </div>
  );
}
