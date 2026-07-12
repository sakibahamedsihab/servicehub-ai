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

  const toggleVerify = async (id: string, current: boolean) => {
    setLoadingId(id);
    try {
      await http.patch(`/api/admin/vendors/${id}/verify`, { isVerified: !current });
      setVendors(vendors.map((v) => v._id === id ? { ...v, isVerified: !current } : v));
      router.refresh();
    } catch {
      alert("Failed to update vendor status.");
    } finally {
      setLoadingId(null);
    }
  };

  if (vendors.length === 0) {
    return (
      <div
        className="py-12 text-center"
        style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)", color: "var(--cl-text-muted)" }}
      >
        <p className="text-sm">No vendors registered yet.</p>
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid var(--cl-border)" }}>
      {/* Table header */}
      <div
        className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-semibold uppercase tracking-wider"
        style={{ background: "var(--cl-warm-gray)", borderBottom: "1px solid var(--cl-border)", color: "var(--cl-text-muted)" }}
      >
        <span className="col-span-4">Business</span>
        <span className="col-span-2">Phone</span>
        <span className="col-span-3">Address</span>
        <span className="col-span-2">Status</span>
        <span className="col-span-1 text-right">Action</span>
      </div>

      {vendors.map((v, i) => (
        <div
          key={v._id}
          className="grid grid-cols-12 gap-4 px-5 py-4 items-center"
          style={{
            borderBottom: i < vendors.length - 1 ? "1px solid var(--cl-border)" : "none",
            background: "var(--cl-surface)",
          }}
        >
          <div className="col-span-4">
            <p className="font-semibold text-sm" style={{ color: "var(--cl-text)" }}>{v.businessName}</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs" style={{ color: "var(--cl-text-muted)" }}>{v.phone}</p>
          </div>
          <div className="col-span-3">
            <p className="text-xs truncate" style={{ color: "var(--cl-text-muted)" }}>{v.address}</p>
          </div>
          <div className="col-span-2">
            {v.isVerified ? (
              <span className="cl-badge cl-badge-accent">Verified</span>
            ) : (
              <span className="cl-badge cl-badge-warning">Pending</span>
            )}
          </div>
          <div className="col-span-1 flex justify-end">
            <button
              disabled={loadingId === v._id}
              onClick={() => toggleVerify(v._id, v.isVerified)}
              className="text-xs font-semibold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-70"
              style={{
                color: v.isVerified ? "#C0392B" : "var(--cl-accent)",
                background: "none",
                border: "none",
                opacity: loadingId === v._id ? 0.5 : 1,
              }}
            >
              {loadingId === v._id ? "…" : v.isVerified ? "Revoke" : "Verify"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
