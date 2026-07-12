"use client";
import { useState } from "react";
import { http } from "@/lib/http";

const PRESET_TIMES = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
  "04:00 PM", "05:00 PM", "06:00 PM",
];

export default function AvailabilityForm({ vendorId }: { vendorId: string }) {
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [customSlot, setCustomSlot] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const addSlot = (time: string) => {
    if (!slots.includes(time)) setSlots([...slots, time]);
  };

  const removeSlot = (time: string) => setSlots(slots.filter((s) => s !== time));

  const addCustomSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSlot.trim()) return;
    if (slots.includes(customSlot.trim())) {
      setError("Slot already added.");
      return;
    }
    setSlots([...slots, customSlot.trim()]);
    setCustomSlot("");
    setError("");
  };

  const handleSave = async () => {
    if (!date || slots.length === 0) {
      setError("Please select a date and add at least one time slot.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await http.post(`/api/vendors/${vendorId}/availability`, { date, slots });
      setSuccess("Availability saved successfully.");
    } catch (err: any) {
      setError(err.message || "Failed to save availability.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="space-y-6 p-6"
      style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)", maxWidth: "36rem" }}
    >
      <div>
        <p className="font-semibold text-sm mb-1" style={{ color: "var(--cl-text)" }}>Configure Availability</p>
        <p className="text-xs" style={{ color: "var(--cl-text-muted)" }}>Set available time slots for a specific date.</p>
      </div>

      {error && (
        <div className="px-4 py-3 text-xs" style={{ background: "#FEF2F0", border: "1px solid #F5C5BC", color: "#C0392B" }}>{error}</div>
      )}
      {success && (
        <div className="px-4 py-3 text-xs" style={{ background: "#F0FAF4", border: "1px solid #B6E8C8", color: "#1A7A3C" }}>{success}</div>
      )}

      <div>
        <label className="cl-label">Date</label>
        <input
          type="date"
          min={new Date().toISOString().split("T")[0]}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="cl-input"
        />
      </div>

      <div>
        <label className="cl-label">Quick add preset times</label>
        <div className="flex flex-wrap gap-1.5 mt-1">
          {PRESET_TIMES.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => addSlot(t)}
              disabled={slots.includes(t)}
              className="text-xs py-1.5 px-2.5 transition-colors cursor-pointer"
              style={{
                background: slots.includes(t) ? "var(--cl-accent-light)" : "var(--cl-warm-gray)",
                color: slots.includes(t) ? "var(--cl-accent)" : "var(--cl-text-muted)",
                border: `1px solid ${slots.includes(t) ? "var(--cl-accent-border)" : "var(--cl-border)"}`,
                cursor: slots.includes(t) ? "default" : "pointer",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={addCustomSlot} className="flex gap-0" style={{ border: "1px solid var(--cl-border)" }}>
        <input
          type="text"
          placeholder="Custom time (e.g. 10:30 AM)"
          value={customSlot}
          onChange={(e) => setCustomSlot(e.target.value)}
          className="flex-grow px-3 py-2 text-sm"
          style={{ background: "var(--cl-warm-gray)", border: "none", color: "var(--cl-text)", outline: "none" }}
        />
        <button
          type="submit"
          className="px-4 py-2 text-xs font-semibold uppercase tracking-wider cursor-pointer"
          style={{ background: "var(--cl-text)", color: "white", border: "none", flexShrink: 0 }}
        >
          Add
        </button>
      </form>

      {slots.length > 0 && (
        <div>
          <label className="cl-label">Configured slots ({slots.length})</label>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {slots.map((s, i) => (
              <span
                key={i}
                className="flex items-center gap-1 text-xs py-1 px-2.5"
                style={{ background: "var(--cl-accent-light)", color: "var(--cl-accent)", border: "1px solid var(--cl-accent-border)" }}
              >
                {s}
                <button
                  type="button"
                  onClick={() => removeSlot(s)}
                  className="ml-1 font-bold hover:opacity-70 cursor-pointer"
                  style={{ color: "var(--cl-accent)" }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        disabled={loading || !date || slots.length === 0}
        onClick={handleSave}
        className="cl-btn-primary w-full text-center"
        style={{ display: "block", opacity: loading || !date || slots.length === 0 ? 0.5 : 1 }}
      >
        {loading ? "Saving…" : "Save Availability"}
      </button>
    </div>
  );
}
