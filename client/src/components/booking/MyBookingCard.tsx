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
    } catch (error) {
      console.error(error);
      alert("Failed to cancel booking.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (currentStatus: string) => {
    switch (currentStatus) {
      case "pending":
        return "bg-amber-50 text-amber-800 border border-amber-200/50";
      case "confirmed":
        return "bg-red-50 text-red-650 border border-red-200/50";
      case "completed":
        return "bg-zinc-900 text-white font-bold border border-zinc-950";
      case "cancelled":
        return "bg-zinc-100 text-zinc-500 border border-zinc-200";
      case "rejected":
        return "bg-zinc-50 text-zinc-400 border border-zinc-200 line-through";
      default:
        return "bg-zinc-55 bg-zinc-50 text-zinc-700 border border-zinc-200";
    }
  };

  return (
    <div className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-sm space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">Booking ID</span>
          <span className="text-xs font-semibold text-zinc-700 block truncate max-w-[150px]">{booking._id}</span>
        </div>
        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${getStatusColor(status)}`}>
          {status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-100 py-3 text-xs">
        <div>
          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-0.5">Date</span>
          <span className="font-bold text-zinc-800">{booking.date}</span>
        </div>
        <div>
          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-0.5">Time Slot</span>
          <span className="font-bold text-zinc-800">{booking.slot}</span>
        </div>
        <div>
          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-0.5">Service ID</span>
          <span className="font-bold text-zinc-650 truncate block max-w-[100px]">{booking.serviceId}</span>
        </div>
        <div>
          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-0.5">Vendor ID</span>
          <span className="font-bold text-zinc-650 truncate block max-w-[100px]">{booking.vendorId}</span>
        </div>
      </div>

      {["pending", "confirmed"].includes(status) && (
        <button
          disabled={loading}
          onClick={handleCancel}
          className="w-full border border-zinc-300 hover:bg-zinc-50 text-red-650 font-bold py-2 rounded-lg text-xs transition uppercase tracking-wider cursor-pointer"
        >
          {loading ? "Cancelling..." : "Cancel Appointment"}
        </button>
      )}
    </div>
  );
}
