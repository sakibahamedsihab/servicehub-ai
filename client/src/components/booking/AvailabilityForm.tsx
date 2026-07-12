"use client";
import { useState } from "react";
import { http } from "@/lib/http.js";

export default function AvailabilityForm({ vendorId }: { vendorId: string }) {
  const [date, setDate] = useState("");
  const [slotInput, setSlotInput] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotInput) return;
    if (slots.includes(slotInput)) {
      setError("Slot already added.");
      return;
    }
    setSlots([...slots, slotInput]);
    setSlotInput("");
    setError("");
  };

  const handleRemoveSlot = (slot: string) => {
    setSlots(slots.filter((s) => s !== slot));
  };

  const handleSave = async () => {
    if (!date || slots.length === 0) {
      setError("Please select a date and add at least one slot.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await http.post(`/api/vendors/${vendorId}/availability`, {
        date,
        slots,
      });
      setSuccess("Availability configured successfully!");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to configure availability.");
    } finally {
      setLoading(false);
    }
  };

  const presetTimes = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl space-y-6 shadow-sm max-w-xl">
      <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Configure Availability</h3>

      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-650 dark:text-red-400 text-xs rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-650 dark:text-emerald-400 text-xs rounded-lg">
          {success}
        </div>
      )}

      <div className="space-y-4">
        {/* Date Selector */}
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Select Date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Presets */}
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">Quick Add Preset Times</label>
          <div className="flex flex-wrap gap-2">
            {presetTimes.map((time, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!slots.includes(time)) setSlots([...slots, time]);
                }}
                className="py-1 px-2.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500 bg-zinc-50 dark:bg-zinc-850 text-zinc-800 dark:text-zinc-200 transition cursor-pointer"
              >
                + {time}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Input */}
        <form onSubmit={handleAddSlot} className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. 10:30 AM"
            value={slotInput}
            onChange={(e) => setSlotInput(e.target.value)}
            className="flex-grow text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="bg-zinc-800 hover:bg-zinc-700 dark:bg-zinc-200 dark:hover:bg-zinc-100 text-white dark:text-zinc-900 font-semibold px-4 rounded-lg text-sm transition cursor-pointer"
          >
            Add
          </button>
        </form>

        {/* Active Slots list */}
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">Configured Slots for Date</label>
          {slots.length === 0 ? (
            <p className="text-zinc-500 text-xs italic">No slots added yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2 bg-zinc-50 dark:bg-zinc-850/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
              {slots.map((s, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 rounded-lg text-xs font-semibold text-zinc-800 dark:text-zinc-200"
                >
                  {s}
                  <button
                    type="button"
                    onClick={() => handleRemoveSlot(s)}
                    className="text-red-500 hover:text-red-700 font-bold ml-1 cursor-pointer"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        disabled={loading || !date || slots.length === 0}
        onClick={handleSave}
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-200 disabled:text-zinc-450 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500 text-white font-semibold py-2.5 rounded-lg text-sm transition shadow-lg cursor-pointer"
      >
        {loading ? "Saving Schedule..." : "Save Schedule"}
      </button>
    </div>
  );
}
