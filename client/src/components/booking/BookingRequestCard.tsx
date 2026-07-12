"use client";
import { useState } from "react";
import { http } from "@/lib/http.js";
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

export default function BookingRequestCard({ booking }: { booking: BookingProps }) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [status, setStatus] = useState(booking.status);

  const handleUpdateStatus = async (newStatus: string) => {
    setLoading(newStatus);
    try {
      await http.patch(`/api/bookings/${booking._id}/status`, {
        status: newStatus,
      });
      setStatus(newStatus);
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to update booking status.");
    } finally {
      setLoading(null);
    }
  };

  const getStatusColor = (currentStatus: string) => {
    switch (currentStatus) {
      case "pending":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400";
      case "confirmed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "completed":
        return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400";
      case "cancelled":
        return "bg-zinc-100 text-zinc-650 dark:bg-zinc-800 dark:text-zinc-400";
      case "rejected":
        return "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400";
      default:
        return "bg-zinc-100 text-zinc-850 dark:bg-zinc-800 dark:text-zinc-200";
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">Booking ID</span>
          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block truncate max-w-[150px]">{booking._id}</span>
        </div>
        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${getStatusColor(status)}`}>
          {status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-100 dark:border-zinc-800/80 py-3 text-xs">
        <div>
          <span className="text-zinc-450 dark:text-zinc-500 block mb-0.5">Date</span>
          <span className="font-bold text-zinc-800 dark:text-zinc-200">{booking.date}</span>
        </div>
        <div>
          <span className="text-zinc-450 dark:text-zinc-500 block mb-0.5">Time Slot</span>
          <span className="font-bold text-zinc-800 dark:text-zinc-200">{booking.slot}</span>
        </div>
        <div>
          <span className="text-zinc-450 dark:text-zinc-500 block mb-0.5">Service ID</span>
          <span className="font-bold text-zinc-800 dark:text-zinc-250 truncate block max-w-[100px]">{booking.serviceId}</span>
        </div>
        <div>
          <span className="text-zinc-450 dark:text-zinc-500 block mb-0.5">Customer ID</span>
          <span className="font-bold text-zinc-800 dark:text-zinc-250 truncate block max-w-[100px]">{booking.customerId}</span>
        </div>
      </div>

      {status === "pending" && (
        <div className="flex gap-2 pt-2">
          <button
            disabled={loading !== null}
            onClick={() => handleUpdateStatus("confirmed")}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1.5 rounded-lg text-xs transition cursor-pointer"
          >
            {loading === "confirmed" ? "Approving..." : "Approve"}
          </button>
          <button
            disabled={loading !== null}
            onClick={() => handleUpdateStatus("rejected")}
            className="flex-1 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold py-1.5 rounded-lg text-xs transition cursor-pointer"
          >
            {loading === "rejected" ? "Rejecting..." : "Reject"}
          </button>
        </div>
      )}

      {status === "confirmed" && (
        <div className="pt-2">
          <button
            disabled={loading !== null}
            onClick={() => handleUpdateStatus("completed")}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-1.5 rounded-lg text-xs transition cursor-pointer"
          >
            {loading === "completed" ? "Completing..." : "Mark Completed"}
          </button>
        </div>
      )}
    </div>
  );
}
