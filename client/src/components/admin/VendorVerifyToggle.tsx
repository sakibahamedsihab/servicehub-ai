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
      <div className="bg-white border border-zinc-200 p-8 rounded-2xl text-center text-zinc-500 text-sm">
        No registered vendors found.
      </div>
    );
  }

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm">
      <table className="min-w-full divide-y divide-zinc-200 text-left text-xs">
        <thead className="bg-zinc-50 uppercase tracking-wider font-bold text-zinc-500 text-[10px]">
          <tr>
            <th className="px-6 py-4">Business Name</th>
            <th className="px-6 py-4">Phone</th>
            <th className="px-6 py-4">Address</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 text-zinc-700">
          {vendors.map((v) => (
            <tr key={v._id} className="hover:bg-zinc-50/50 transition">
              <td className="px-6 py-4 font-bold text-zinc-900">{v.businessName}</td>
              <td className="px-6 py-4">{v.phone}</td>
              <td className="px-6 py-4 max-w-xs truncate">{v.address}</td>
              <td className="px-6 py-4">
                {v.isVerified ? (
                  <span className="bg-red-50 text-red-650 text-[10px] font-bold px-2.5 py-1 rounded-full border border-red-200/50 uppercase tracking-wider">
                    Verified
                  </span>
                ) : (
                  <span className="bg-amber-50 text-amber-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-200/50 uppercase tracking-wider">
                    Pending Review
                  </span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  disabled={loadingId === v._id}
                  onClick={() => handleToggleVerify(v._id, v.isVerified)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition uppercase tracking-wider cursor-pointer ${
                    v.isVerified
                      ? "border border-zinc-300 hover:bg-zinc-50 text-zinc-700"
                      : "bg-zinc-900 hover:bg-zinc-800 text-white"
                  }`}
                >
                  {loadingId === v._id ? "..." : v.isVerified ? "Revoke Verify" : "Verify Pro"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
