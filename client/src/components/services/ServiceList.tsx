"use client";
import { useState } from "react";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

interface Service {
  _id: string;
  title: string;
  category: string;
  price: number;
  description?: string;
}

export default function ServiceList({ initialServices }: { initialServices: Service[] }) {
  const router = useRouter();
  const [services, setServices] = useState(initialServices);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try {
      await http.delete(`/api/services/${id}`);
      setServices(services.filter((s) => s._id !== id));
      router.refresh();
    } catch {
      alert("Failed to delete service.");
    }
  };

  if (services.length === 0) {
    return (
      <div
        className="py-12 text-center"
        style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)", color: "var(--cl-text-muted)" }}
      >
        <p className="text-sm">No services yet. Add one above.</p>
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
        <span className="col-span-5">Service</span>
        <span className="col-span-3">Category</span>
        <span className="col-span-2">Price</span>
        <span className="col-span-2 text-right">Action</span>
      </div>

      {services.map((s, i) => (
        <div
          key={s._id}
          className="grid grid-cols-12 gap-4 px-5 py-4 items-center"
          style={{
            borderBottom: i < services.length - 1 ? "1px solid var(--cl-border)" : "none",
            background: "var(--cl-surface)",
          }}
        >
          <div className="col-span-5">
            <p className="font-semibold text-sm line-clamp-1" style={{ color: "var(--cl-text)" }}>{s.title}</p>
            {s.description && (
              <p className="text-xs line-clamp-1 mt-0.5" style={{ color: "var(--cl-text-subtle)" }}>{s.description}</p>
            )}
          </div>
          <div className="col-span-3">
            <span className="cl-badge cl-badge-accent">{s.category}</span>
          </div>
          <div className="col-span-2">
            <span className="font-bold text-sm" style={{ color: "var(--cl-accent)" }}>${s.price}</span>
          </div>
          <div className="col-span-2 flex justify-end">
            <button
              onClick={() => handleDelete(s._id)}
              className="text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer hover:underline"
              style={{ color: "#C0392B", background: "none", border: "none" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
