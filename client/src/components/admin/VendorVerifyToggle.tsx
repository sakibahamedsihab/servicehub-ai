"use client";
import { useState } from "react";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

interface Vendor {
  _id: string;
  businessName: string;
  phone: string;
  address: string;
  isVerified: boolean;
  userId: string;
}

export default function VendorVerifyToggle({ initialVendors }: { initialVendors: Vendor[] }) {
  const router = useRouter();
  const [vendors, setVendors] = useState(initialVendors);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleToggleVerify = async (id: string, currentStatus: boolean) => {
    setLoadingId(id);
    const targetStatus = !currentStatus;

    try {
      await http.patch(`/api/admin/vendors/${id}/verify`, {
        isVerified: targetStatus,
      });

      setVendors(
        vendors.map((v) => (v._id === id ? { ...v, isVerified: targetStatus } : v))
      );
      router.refresh();
    } catch (error) {
      console.error("Verification toggle failed:", error);
      alert("Failed to update vendor verification status.");
    } finally {
      setLoadingId(null);
    }
  };

  if (vendors.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-2xl text-center text-zinc-500 text-sm">
        No registered vendors found.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
      <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800 text-left text-xs">
        <thead className="bg-zinc-50 dark:bg-zinc-850/50 uppercase tracking-wider font-bold text-zinc-500">
          <tr>
            <th className="px-6 py-3">Business Name</th>
            <th className="px-6 py-3">Phone</th>
            <th className="px-6 py-3">Address</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800 text-zinc-700 dark:text-zinc-300">
          {vendors.map((v) => (
            <tr key={v._id}>
              <td className="px-6 py-4 font-bold text-zinc-900 dark:text-white">{v.businessName}</td>
              <td className="px-6 py-4">{v.phone}</td>
              <td className="px-6 py-4 max-w-xs truncate">{v.address}</td>
              <td className="px-6 py-4">
                {v.isVerified ? (
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
                    Verified
                  </span>
                ) : (
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full dark:bg-amber-900/30 dark:text-amber-400">
                    Pending Review
                  </span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  disabled={loadingId === v._id}
                  onClick={() => handleToggleVerify(v._id, v.isVerified)}
                  className={`text-xs font-semibold px-3 py-1 rounded transition cursor-pointer ${
                    v.isVerified
                      ? "border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
                >
                  {loadingId === v._id ? "Updating..." : v.isVerified ? "Revoke Verify" : "Verify Pro"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
